/** Site name. Used as `og:site_name` and the fallback title. */
export const SITE_NAME = "Rowen® Brand Agency";
/** Fallback meta description for pages that don't set their own. */
export const SITE_DESCRIPTION =
  "Agencia de diseño integral: creamos marcas distintivas y sitios web a medida que potencian el negocio de nuestros clientes. Branding y websites en España y Argentina.";
/** Canonical origin. Pilot domain; switch to https://www.rowen.es at cutover. */
export const SITE_URL = (typeof process !== "undefined" ? process.env.PUBLIC_SITE_URL : undefined) ??
  "https://rowen-astro.pages.dev";
/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "es-ES";
/** Routes excluded from search and the sitemap. */
export const NOINDEX_ROUTES: string[] = ["/404", "/gracias", "/politicas-legales", "/landing-constructoras", "/paquete-de-entrega-website"];
/** Base path of the deployment ("/" on a root domain, "/rowen-astro/" on GitHub Pages). */
export const BASE = import.meta.env.BASE_URL;
/** Prefix an internal path with the deployment base. */
export const withBase = (path: string) =>
  `${BASE.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
/**
 * Origin used for canonical URLs and structured data. During the pilot it
 * points at the live site so the preview never competes with rowen.es.
 */
export const CANONICAL_ORIGIN =
  (typeof process !== "undefined" ? process.env.PUBLIC_CANONICAL_ORIGIN : undefined) ??
  SITE_URL;
/** Live site. Pages not migrated yet link here. */
export const LIVE_URL = "https://www.rowen.es";
/** WhatsApp Business number (international format, digits only). */
export const WHATSAPP_NUMBER = "5493424361896";
export const WHATSAPP_TEXT = "Hola Rowen, quiero consultar por un proyecto.";
export const CONTACT_EMAIL = "hola@rowen.es";
export const SOCIAL = {
  instagram: "https://www.instagram.com/rowenagency/",
  linkedin: "https://www.linkedin.com/company/rowenagency/",
};

/** URL de un archivo de `public/assets`, con el prefijo de despliegue. */
export const asset = (name: string) => withBase(`/assets/${name}`);
