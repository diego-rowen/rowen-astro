# Sistema de clases del piloto

Convención (la de Lumos para Astro, ver `LUMOS.md`):

- Raíz de cada bloque: `familia_wrap`. Hijos: `familia_rol` (por función, nunca por mecanismo).
- Estados con prefijo `is-` (`is-open`, `is-compact`, `is-visible`…).
- Sin `px` (todo en `rem`; se mantiene `1px` en bordes finos y los breakpoints de media queries).
- Las clases de runtime de Webflow (`w-*`, `w-node-*`) se eliminaron; solo quedaron las reglas que el sitio usaba, con nombres propios (`embed`, `inline-block`, `layout-grid`, `button-base`, `input-base`, `tabs-base`…).
- Los ids que usan los scripts (`#rwn`, `#rwb`, `#rwc`, `#rwl`, `#sp`, `#sp-head`, `#proyectos-cinta`, `#testimonios`) no se tocaron.
- Utilidades heredadas (`padding-global`, `margin-*`, `text-size-*`, `heading-style-*`, `background-color-*`, `container-*`) siguen con su nombre; unificarlas con las utilidades y tokens de `src/styles` es la siguiente fase.

## Equivalencias (nombre anterior → nuevo)

### background-video

| Antes | Ahora |
| --- | --- |
| `w-background-video-atom` | `background-video_atom` |

### checkbox-base

| Antes | Ahora |
| --- | --- |
| `w-checkbox-input` | `checkbox-base_input` |

### consent

| Antes | Ahora |
| --- | --- |
| `rwc-d (Widgets)` | `consent_description` |
| `rwc-ghost (Widgets)` | `consent_ghost` |
| `rwc-opt (Widgets)` | `consent_option` |
| `rwc-row (Widgets)` | `consent_actions` |
| `rwc-sw (Widgets)` | `consent_switch` |
| `rwc-t (Widgets)` | `consent_title` |
| `rwc-tg (Widgets)` | `consent_toggle` |

### contact

| Antes | Ahora |
| --- | --- |
| `contact2_component` | `contact_layout` |
| `pricing25_component` | `contact_tabs` |
| `pricing25_tab-pane` | `contact_tab-pane` |
| `section_contact2` | `contact_wrap` |

### contact-direct

| Antes | Ahora |
| --- | --- |
| `rwc-b (Contacto)` | `contact-direct_button` |
| `rwc-d (Contacto)` | `contact-direct_wrap` |
| `rwc-db (Contacto)` | `contact-direct_actions` |
| `rwc-dh (Contacto)` | `contact-direct_title` |
| `rwc-ds (Contacto)` | `contact-direct_text` |

### contact-form

| Antes | Ahora |
| --- | --- |
| `button-submit` | `contact-form_submit` |
| `checkbox-3` | `contact-form_checkbox` |
| `checkbox-field-3` | `contact-form_check` |
| `checkbox-label` | `contact-form_check-label` |
| `error-message` | `contact-form_error` |
| `error-text` | `contact-form_error-text` |
| `form-checkbox-2col` | `contact-form_checks` |
| `form-field-2col` | `contact-form_row` |
| `form-field-wrapper` | `contact-form_field` |
| `form_field-label-2` | `contact-form_label` |
| `form_input-4` | `contact-form_input` |
| `rowen-form-2` | `contact-form_wrap` |
| `success-message-2` | `contact-form_success` |
| `success-text` | `contact-form_success-text` |
| `textarea` | `contact-form_textarea` |
| `w-form-done` | `contact-form_done` |
| `w-form-fail` | `contact-form_fail` |

### contact-steps

| Antes | Ahora |
| --- | --- |
| `rwc-i (Contacto)` | `contact-steps_wrap` |
| `rwc-n (Contacto)` | `contact-steps_number` |
| `rwc-p (Contacto)` | `contact-steps_lead` |
| `rwc-s (Contacto)` | `contact-steps_list` |

### cta-final

| Antes | Ahora |
| --- | --- |
| `cta` | `cta-final_title` |
| `section_cta25` | `cta-final_wrap` |

### cta-image

| Antes | Ahora |
| --- | --- |
| `banner` | `cta-image_banner` |
| `cta53_background-image` | `cta-image_image` |
| `cta53_background-image-wrapper` | `cta-image_background` |
| `cta53_card` | `cta-image_card` |
| `cta53_card-content` | `cta-image_card-content` |
| `cta53_component` | `cta-image_inner` |
| `image-overlay-layer` | `cta-image_overlay` |
| `section_cta53` | `cta-image_wrap` |

### estados

| Antes | Ahora |
| --- | --- |
| `done (Widgets)` | `is-done` |
| `drag (Cinta)` | `is-dragging` |
| `first` | `is-first` |
| `fx-f` | `fx-reveal` |
| `fx-in` | `is-revealed` |
| `fx-pv-fail` | `is-failed` |
| `fx-rated` | `is-rated` |
| `go (Servicios)` | `is-playing` |
| `home` | `is-home` |
| `intro` | `is-intro` |
| `is-c` | `is-compact` |
| `is-mobile-1col` | `is-stack-mobile` |
| `is-o` | `is-open` |
| `is-select-input` | `is-select` |
| `m (Cinta)` | `is-square` |
| `nt (Servicios)` | `is-no-transition` |
| `off (Logos)` | `is-paused` |
| `on (Navbar)` | `is-on` |
| `on (Servicios)` | `is-active` |
| `on (Widgets)` | `is-on` |
| `open (Navbar)` | `is-open` |
| `paused (Servicios)` | `is-paused` |
| `r (Cinta)` | `is-second` |
| `rdy` | `is-ready` |
| `rev (Logos)` | `is-reverse` |
| `rwb-in` | `is-in` |
| `rwb-reveal` | `is-reveal` |
| `rwb-wait` | `is-waiting` |
| `rwc-in (Contacto)` | `is-in` |
| `rwc-in (Widgets)` | `is-in` |
| `rwc-js (Contacto)` | `is-js` |
| `rwt-js` | `is-js` |
| `rwt-on` | `is-on` |
| `show (Navbar)` | `is-shown` |
| `sp-in` | `is-in` |
| `v (Logos)` | `is-visible` |
| `v2` | `is-more` |
| `w (Cinta)` | `is-wide` |
| `w--tab-active` | `is-active` |
| `w-background-video` | `background-video` |
| `w-button` | `button-base` |
| `w-checkbox` | `checkbox-base` |
| `w-embed` | `embed` |
| `w-form` | `form-base` |
| `w-form-label` | `form-label-base` |
| `w-inline-block` | `inline-block` |
| `w-input` | `input-base` |
| `w-layout-grid` | `layout-grid` |
| `w-nav-brand` | `nav-brand-base` |
| `w-round` | `is-round` |
| `w-select` | `select-base` |
| `w-slider` | `slider-base` |
| `w-tabs` | `tabs-base` |

### footer

| Antes | Ahora |
| --- | --- |
| `footer-link` | `footer_link` |
| `footer3_bottom-wrapper` | `footer_bottom` |
| `footer3_component` | `footer_wrap` |
| `footer3_details-wrapper` | `footer_details` |
| `footer3_left-wrapper` | `footer_left` |
| `footer3_link-list` | `footer_links` |
| `footer3_logo-link` | `footer_logo` |
| `footer3_menu-wrapper` | `footer_menu` |
| `footer3_social-link` | `footer_social-link` |
| `footer3_social-list` | `footer_social-list` |
| `footer3_top-wrapper` | `footer_top` |
| `icon-embed-xsmall` | `footer_icon` |
| `image-sorlist-wrapper` | `footer_rating` |
| `sorlist-image` | `footer_rating-image` |

### gallery

| Antes | Ahora |
| --- | --- |
| `collection-item` | `gallery_item-1` |
| `collection-item-2` | `gallery_item-2` |
| `collection-item-3` | `gallery_item-3` |
| `collection-item-4` | `gallery_item-4` |
| `gallery8_component` | `gallery_layout` |
| `gallery8_image-wrapper-large` | `gallery_image-large` |
| `gallery8_image1` | `gallery_image-1` |
| `gallery8_image2` | `gallery_image-2` |
| `gallery8_image3` | `gallery_image-3` |
| `gallery8_image4` | `gallery_image-4` |
| `recent-projects-wrapper` | `gallery_recent` |
| `section_gallery8` | `gallery_wrap` |
| `w-dyn-item` | `gallery_item` |
| `w-dyn-items` | `gallery_items` |
| `w-dyn-list` | `gallery_list` |

### hero-design

| Antes | Ahora |
| --- | --- |
| `header82-video-wrapper` | `hero-design_video` |
| `header82_component` | `hero-design_inner` |
| `header82_content-bottom` | `hero-design_bottom` |
| `header82_ix-trigger` | `hero-design_trigger` |
| `header82_lightbox` | `hero-design_lightbox` |
| `layout424_component` | `hero-design_layout` |
| `layout424_content` | `hero-design_content` |
| `layout424_heading` | `hero-design_heading` |
| `layout424_heading-list` | `hero-design_heading-list` |
| `layout424_ix-trigger` | `hero-design_heading-trigger` |
| `rowen-intro` | `hero-design_eyebrow` |
| `section_header82` | `hero-design_wrap` |

### hero-projects

| Antes | Ahora |
| --- | --- |
| `section_header44` | `hero-projects_wrap` |
| `tm` | `hero-projects_tm` |

### hero-slogan

| Antes | Ahora |
| --- | --- |
| `hn-eb` | `hero-slogan_eyebrow` |
| `hn-l` | `hero-slogan_line` |
| `hn-pin` | `hero-slogan_pin` |
| `hn-stack` | `hero-slogan_stack` |
| `hn-tm` | `hero-slogan_tm` |
| `hn-vid` | `hero-slogan_video` |
| `hn-words` | `hero-slogan_words` |

### logos

| Antes | Ahora |
| --- | --- |
| `rwl` | `logos_wrap` |
| `rwl-head` | `logos_head` |
| `rwl-row` | `logos_row` |
| `rwl-rows` | `logos_rows` |
| `rwl-t` | `logos_tile` |
| `rwl-track` | `logos_track` |
| `rwl-up` | `logos_reveal` |

### navbar

| Antes | Ahora |
| --- | --- |
| `lb` | `navbar_logo-black` |
| `lw` | `navbar_logo-white` |
| `rwn` | `navbar_wrap` |
| `rwn-ac` | `navbar_accordion` |
| `rwn-bar` | `navbar_bar` |
| `rwn-ch` | `navbar_chevron` |
| `rwn-cta` | `navbar_cta` |
| `rwn-dd` | `navbar_dropdown` |
| `rwn-has` | `navbar_panel-parent` |
| `rwn-l` | `navbar_link` |
| `rwn-links` | `navbar_links` |
| `rwn-logo` | `navbar_logo` |
| `rwn-pc` | `navbar_panel-cta` |
| `rwn-pf` | `navbar_panel-footer` |
| `rwn-pi` | `navbar_panel-item` |
| `rwn-pl` | `navbar_panel-list` |
| `rwn-pn` | `navbar_panel` |
| `rwn-so` | `navbar_panel-social` |
| `rwn-solo` | `navbar_logo-solo` |
| `rwn-sub` | `navbar_sub` |
| `rwn-subin` | `navbar_sub-inner` |
| `rwn-tg` | `navbar_toggle` |

### project-video

| Antes | Ahora |
| --- | --- |
| `fx-pv` | `project-video_wrap` |
| `fx-pv-hero` | `project-video_hero` |
| `fx-pv-host` | `project-video_host` |

### projects-ribbon

| Antes | Ahora |
| --- | --- |
| `pc-ar` | `projects-ribbon_arrow` |
| `pc-card` | `projects-ribbon_card` |
| `pc-grp` | `projects-ribbon_group` |
| `pc-head` | `projects-ribbon_head` |
| `pc-ov` | `projects-ribbon_overlay` |
| `pc-row` | `projects-ribbon_row` |
| `pc-rows` | `projects-ribbon_rows` |
| `pc-sec` | `projects-ribbon_wrap` |
| `pc-tg` | `projects-ribbon_tags` |
| `pc-tgw` | `projects-ribbon_tags-wrap` |
| `pc-track` | `projects-ribbon_track` |
| `pc-tt` | `projects-ribbon_card-title` |

### rating

| Antes | Ahora |
| --- | --- |
| `f (Widgets)` | `rating_star-fill` |
| `fx-rate` | `rating_wrap` |
| `fx-score` | `rating_score` |
| `fx-sl` | `rating_label` |
| `fx-star` | `rating_star` |
| `fx-stars` | `rating_stars` |

### services

| Antes | Ahora |
| --- | --- |
| `in (Servicios)` | `services_piece-inner` |
| `sp` | `services_wrap` |
| `sp-body` | `services_body` |
| `sp-btns` | `services_actions` |
| `sp-eyebrow` | `services_eyebrow` |
| `sp-h` | `services_title` |
| `sp-head` | `services_head` |
| `sp-link` | `services_link` |
| `sp-lt` | `services_link-text` |
| `sp-p` | `services_description` |
| `sp-panel` | `services_panel` |
| `sp-pc` | `services_piece` |
| `sp-pill` | `services_pill` |
| `sp-pills` | `services_pills` |
| `sp-stage` | `services_stage` |
| `sp-txt` | `services_text` |

### services-showcase

| Antes | Ahora |
| --- | --- |
| `sv2` | `services-showcase_wrap` |
| `sv2-card` | `services-showcase_card` |
| `sv2-f` | `services-showcase_footer` |
| `sv2-in` | `services-showcase_inner` |
| `sv2-m` | `services-showcase_media` |
| `sv2-mq` | `services-showcase_marquee` |
| `sv2-s` | `services-showcase_text` |
| `sv2-t` | `services-showcase_title` |
| `sv2-tr` | `services-showcase_track` |
| `sv2-w` | `services-showcase_window` |
| `sv2-wi` | `services-showcase_slide` |
| `sv2-wp` | `services-showcase_slide-picture` |

### slider-base

| Antes | Ahora |
| --- | --- |
| `w-slide` | `slider-base_slide` |
| `w-slider-arrow-left` | `slider-base_arrow-left` |
| `w-slider-arrow-right` | `slider-base_arrow-right` |
| `w-slider-mask` | `slider-base_mask` |
| `w-slider-nav` | `slider-base_nav` |
| `w-slider-nav-invert` | `slider-base_nav-invert` |

### stats

| Antes | Ahora |
| --- | --- |
| `layout242_component` | `stats_layout` |
| `layout242_item` | `stats_item` |
| `layout242_list` | `stats_list` |
| `numbers-home` | `stats_content` |
| `section_layout242` | `stats_wrap` |

### tabs-base

| Antes | Ahora |
| --- | --- |
| `w-tab-content` | `tabs-base_content` |
| `w-tab-pane` | `tabs-base_pane` |

### testimonials

| Antes | Ahora |
| --- | --- |
| `rwt` | `testimonials_wrap` |
| `rwt-a` | `testimonials_author` |
| `rwt-av` | `testimonials_avatar` |
| `rwt-c` | `testimonials_card` |
| `rwt-g` | `testimonials_layout` |
| `rwt-in` | `testimonials_inner` |
| `rwt-t` | `testimonials_quote` |

### testimonials-slider

| Antes | Ahora |
| --- | --- |
| `section_testimonial15` | `testimonials-slider_wrap` |
| `testimonial15_arrow` | `testimonials-slider_arrow` |
| `testimonial15_arrow-icon` | `testimonials-slider_arrow-icon` |
| `testimonial15_client` | `testimonials-slider_client` |
| `testimonial15_client-image` | `testimonials-slider_client-image` |
| `testimonial15_client-image-wrapper` | `testimonials-slider_client-image-wrap` |
| `testimonial15_client-info` | `testimonials-slider_client-info` |
| `testimonial15_component` | `testimonials-slider_layout` |
| `testimonial15_content` | `testimonials-slider_content` |
| `testimonial15_content-right` | `testimonials-slider_content-right` |
| `testimonial15_mask` | `testimonials-slider_mask` |
| `testimonial15_slide` | `testimonials-slider_slide` |
| `testimonial15_slide-nav` | `testimonials-slider_slide-nav` |

### whatsapp-prompt

| Antes | Ahora |
| --- | --- |
| `rwb` | `whatsapp-prompt_wrap` |
| `rwb-cta` | `whatsapp-prompt_cta` |
| `rwb-p` | `whatsapp-prompt_text` |
| `rwb-r` | `whatsapp-prompt_row` |
| `rwb-t` | `whatsapp-prompt_title` |
| `rwb-wa` | `whatsapp-prompt_button` |
| `rwb-x` | `whatsapp-prompt_close` |

## Utilidades y tokens

Los tokens (colores y espaciado por breakpoint) están en `src/styles/site-tokens.css`.

Espaciado: `mb-s` = margin-bottom con `--space-s`; lados `mb`, `mt`, `my`, `pb`, `pt`, `py`; tamaños `tiny`, `xs`, `s`, `m`, `l`, `xxl`. Secciones: `section-pad-l`, `section-pad-xl`.

| Antes | Ahora |
| --- | --- |
| `align-center` | `mx-auto` |
| `background-color-black` | `bg-black` |
| `background-color-gray` | `bg-gray` |
| `background-color-white` | `bg-white` |
| `button` | `btn` |
| `button-base` | `btn-base` |
| `button-group` | `btn-group` |
| `button-wrapper` | `btn-wrap` |
| `container-large` | `container-wide` |
| `container-small` | `container-narrow` |
| `heading-style-big` | `type-display` |
| `heading-style-h1` | `type-h1` |
| `heading-style-h2` | `type-h2` |
| `heading-style-h3` | `type-h3` |
| `heading-style-h5` | `type-h5` |
| `max-width-custom` | `measure-custom` |
| `max-width-large` | `measure-l` |
| `padding-global` | `site-padding` |
| `padding-section-large` | `section-pad-l` |
| `padding-section-xlarge` | `section-pad-xl` |
| `text-align-center` | `text-center` |
| `text-color-gray-2` | `text-gray-2` |
| `text-color-gray-3` | `text-gray-3` |
| `text-color-gray-4` | `text-gray-4` |
| `text-color-white` | `text-white` |
| `text-size-large` | `text-lg` |
| `text-size-medium` | `text-md` |
| `text-size-regular` | `text-base` |
| `text-size-small` | `text-sm` |
| `text-style-nowrap` | `nowrap` |
| `text-weight-semibold` | `text-semibold` |
| `margin-bottom` + `margin-small` (y combinaciones lado + tamaño) | `mb-s` |
