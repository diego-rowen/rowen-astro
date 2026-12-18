// Cloudflare Pages Function: recibe los formularios del sitio y los envía por email con Resend.
// Variables de entorno (Cloudflare Pages > Settings > Variables, tipo Secret):
//   RESEND_API_KEY   clave de Resend
//   MAIL_FROM        remitente verificado en Resend, ej. "Rowen Web <web@rowen.es>"
//   MAIL_TO          destinatarios separados por coma
//   TURNSTILE_SECRET (opcional) clave secreta de Cloudflare Turnstile; si falta no se valida
interface Env { RESEND_API_KEY: string; MAIL_FROM: string; MAIL_TO: string; TURNSTILE_SECRET?: string }

const SYSTEM = new Set(["form", "cf-turnstile-response", "website_url"]); // website_url = honeypot
const FORMS: Record<string, { title: string; subject: string }> = {
  contacto: { title: "Nueva solicitud de propuesta", subject: "Nueva solicitud desde rowen.es" },
  constructoras: { title: "Nueva consulta · Constructoras", subject: "Nueva consulta (constructoras) desde rowen.es" },
};
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const label = (k: string) => k.replace(/[-_]+/g, " ").trim();
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

export function renderEmail(kind: string, data: Record<string, string>) {
  const f = FORMS[kind] ?? FORMS.contacto;
  const name = data["Nombre-y-Apellido"] || data["Nombre"] || "Sin nombre";
  const email = data["Email"] || "";
  const phone = (data["Telefono"] || "").replace(/[^\d+]/g, "");
  const msg = data["Mensaje"] || "";
  const rows = Object.entries(data).filter(([k, v]) => k !== "Mensaje" && v)
    .map(([k, v]) => [k, v === "on" ? "Sí" : v]).map(([k, v]) => `<tr><td style="padding:10px 0;width:38%;color:#6b6b6b;font-size:13px;border-bottom:1px solid #eee;vertical-align:top">${esc(label(k))}</td><td style="padding:10px 0;font-size:15px;color:#111;border-bottom:1px solid #eee">${esc(v)}</td></tr>`).join("");
  const btn = (href: string, text: string, bg: string, fg: string) => `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:12px 22px;border-radius:100px;background:${bg};color:${fg};font-size:14px;font-weight:600;text-decoration:none">${text}</a>`;
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#f2f2f2;font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif">
<div style="display:none;max-height:0;overflow:hidden">${esc(name)} escribió desde rowen.es</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f2f2;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:16px;overflow:hidden">
<tr><td style="background:#000;padding:28px 32px"><div style="color:#fff;font-size:22px;font-weight:800;letter-spacing:2px">ROWEN<span style="font-size:11px;vertical-align:super">®</span></div><div style="color:#9a9a9a;font-size:13px;margin-top:6px">${esc(f.title)}</div></td></tr>
<tr><td style="padding:32px 32px 8px"><div style="font-size:13px;color:#6b6b6b">De</div><div style="font-size:24px;font-weight:700;color:#111;margin:2px 0 4px">${esc(name)}</div>${email ? `<a href="mailto:${esc(email)}" style="color:#186eef;font-size:15px;text-decoration:none">${esc(email)}</a>` : ""}</td></tr>
${msg ? `<tr><td style="padding:20px 32px 0"><div style="background:#f6f8ff;border-left:4px solid #186eef;border-radius:8px;padding:18px 20px"><div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#6b6b6b;margin-bottom:8px">Mensaje</div><div style="font-size:16px;line-height:1.55;color:#111;white-space:pre-wrap">${esc(msg)}</div></div></td></tr>` : ""}
<tr><td style="padding:20px 32px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table></td></tr>
<tr><td style="padding:24px 32px 32px">${email ? btn(`mailto:${email}?subject=${encodeURIComponent("Re: tu consulta a Rowen")}`, "Responder por email", "#186eef", "#fff") : ""}${phone ? btn(`https://wa.me/${phone.replace("+", "")}`, "Escribir por WhatsApp", "#111", "#fff") : ""}</td></tr>
<tr><td style="background:#fafafa;padding:16px 32px;font-size:12px;color:#8a8a8a">Enviado desde el formulario de rowen.es · ${new Date().toLocaleString("es-AR", { timeZone: "America/Argentina/Buenos_Aires" })}</td></tr>
</table></td></tr></table></body></html>`;
  const text = `${f.title}\n\n${Object.entries(data).map(([k, v]) => `${label(k)}: ${v}`).join("\n")}`;
  return { subject: `${f.subject} · ${name}`, html, text, replyTo: email };
}

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  let form: FormData;
  try { form = await request.formData(); } catch { return json({ ok: false, error: "bad_request" }, 400); }
  if (form.get("website_url")) return json({ ok: true }); // honeypot: bots reciben "ok" y no se envía nada
  if (env.TURNSTILE_SECRET) {
    const t = String(form.get("cf-turnstile-response") || "");
    const v = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: t, remoteip: request.headers.get("CF-Connecting-IP") || "" }) });
    if (!((await v.json()) as { success: boolean }).success) return json({ ok: false, error: "antispam" }, 403);
  }
  const data: Record<string, string> = {};
  for (const [k, v] of form.entries()) if (!SYSTEM.has(k) && typeof v === "string") data[k] = v.trim().slice(0, 5000);
  if (!data["Email"] || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data["Email"])) return json({ ok: false, error: "email" }, 400);
  const mail = renderEmail(String(form.get("form") || "contacto"), data);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ from: env.MAIL_FROM, to: env.MAIL_TO.split(",").map((s) => s.trim()), reply_to: mail.replyTo, subject: mail.subject, html: mail.html, text: mail.text }),
  });
  if (!res.ok) return json({ ok: false, error: "send_failed" }, 502);
  return json({ ok: true });
};
