# Rowen en Astro (piloto)

Piloto de reconstrucción de **Inicio** y **Contacto** de rowen.es con [Astro](https://astro.build) + [Lumos for Astro](https://lumosframework.com), editable con [Stacki](https://stacki.build).

- Contenido tomado en solo lectura del sitio actual (Webflow). No se modificó nada allí.
- La previa declara como `canonical` las URLs de rowen.es (`PUBLIC_CANONICAL_ORIGIN`) para no competir con el sitio real.
- Imágenes y video de Inicio se cargan del CDN de Webflow durante el piloto; en la migración se descargan y se optimizan con `astro:assets`.
- Formulario: define `PUBLIC_FORM_ENDPOINT` (Formspree, Web3Forms o función propia). Sin endpoint no envía nada.

```sh
npm install
npm run dev
npm run build
```

Variables de entorno: `PUBLIC_SITE_URL`, `PUBLIC_BASE` (ej. `/rowen-astro`), `PUBLIC_CANONICAL_ORIGIN`, `PUBLIC_FORM_ENDPOINT`.
