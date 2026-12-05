# Checklist de Lanzamiento — CODEXAL

Lista de verificación operativa, técnica y legal que debes completar antes de publicar el sitio web corporativo de **CODEXAL** en producción.

> **Aviso de transparencia legal:** Las páginas legales, la política de cookies opt-in y las medidas de seguridad implementadas constituyen una base técnica y estructural. Su validez jurídica final requiere revisión y aprobación de un abogado especialista en normativa peruana antes del lanzamiento público.

---

## 1. Completar datos reales en `.env` y eliminar marcadores `[COMPLETAR: …]`
- [ ] Configurar en el `.env` de producción (tomando como referencia `.env.example`):
  - `APP_NAME=CODEXAL`
  - `APP_URL=https://tu-dominio.com`
  - `APP_LOCALE=es`
  - `COMPANY_EMAIL=` (correo corporativo real; elimina `[COMPLETAR: Correo electrónico de contacto]`)
  - `COMPANY_WHATSAPP=` (número internacional sin `+` ni espacios, ej. `51999999999`, para activar la CTA principal y el botón flotante)
  - `COMPANY_WHATSAPP_MESSAGE=` (mensaje prellenado)
  - `COMPANY_LEGAL_NAME=` (elimina `[COMPLETAR: Razón social o titular]`)
  - `COMPANY_TAX_ID=` (elimina `[COMPLETAR: RUC]`)
  - `COMPANY_ADDRESS=` (elimina `[COMPLETAR: Domicilio fiscal]` y habilita `LocalBusiness` en JSON-LD)
  - `COMPANY_COUNTRY=PE`
  - `COMPANY_INSTAGRAM_URL=`, `COMPANY_FACEBOOK_URL=`, `COMPANY_LINKEDIN_URL=` (solo las redes activas; las vacías se ocultan automáticamente)
- [ ] Verificar en `/legal-notice` y `/privacy-policy` que no quede ningún marcador `[COMPLETAR: …]`.
- [ ] Verificar en `ClosingSection` si reemplazarás el respaldo temporal `public/images/photo-2.webp` agregando `public/images/studio-photo.webp`.

## 2. Revisión legal por un abogado (Perú)
- [ ] Solicitar revisión jurídica de `/legal-notice`, `/privacy-policy`, `/cookie-policy` y `/terms` conforme a:
  - **Ley N.° 29733** (Ley de Protección de Datos Personales) y su **Reglamento D.S. N.° 016-2024-JUS**.
  - Procedimiento interno de atención de **derechos ARCO** y plazos legales.
  - Evaluación sobre la **inscripción de bancos de datos personales** ante la ANPD (MINJUSDH) si aplicara a la operación comercial.
  - **Código de Protección y Defensa del Consumidor (Ley N.° 29571)** y Reglamento del Libro de Reclamaciones.
- [ ] Si se modifican textos legales después del lanzamiento, incrementar `legal_version` en `config/company.php` y actualizar `COMPANY_LEGAL_UPDATED_AT` para re-solicitar consentimiento de cookies cuando exista analítica activa.

## 3. Implementar el Libro de Reclamaciones virtual (Anexo III)
- [ ] Contratar o implementar una plataforma conforme al **Anexo III del Reglamento del Libro de Reclamaciones** con su aviso oficial visible y emisión de constancia con código correlativo.
- [ ] Configurar `COMPANY_COMPLAINTS_BOOK_URL=` en `.env` para habilitar automáticamente el enlace `LIBRO DE RECLAMACIONES` en la segunda línea del footer (mientras esté vacío permanece oculto).

## 4. Derechos comerciales de activos multimedia
- [ ] Confirmar licencias y derechos de uso comercial de todos los videos e imágenes en `public/videos/` y `public/images/` (`hero-video.mp4`, `scroll-video.mp4`, `photo-1..3`, `og-image.jpg` y futuro `studio-photo`).
- [ ] Si en el futuro se incorporan fotografías o videos con personas identificables o marcas de clientes, contar con autorización escrita previa.

## 5. Secuencias de scroll en despliegue
- [ ] Las carpetas `public/images/scroll-sequence/` y `public/images/scroll-sequence-mobile/` están en `.gitignore` para no inflar el repositorio Git.
- [ ] En el servidor (o durante el pipeline de CI/CD) ejecutar `npm run extract-scroll-frames` (requiere `ffmpeg` con `libwebp`) o subir ambas carpetas generadas a `public/images/` antes de abrir el sitio al público.
- [ ] Verificar que `frame_0001.webp` a `frame_0150.webp` respondan `200 OK` en escritorio y móvil.

## 6. Google Business Profile
- [ ] Crear o verificar la ficha corporativa de **CODEXAL** en Google Business Profile (si aplica).
- [ ] Cargar la URL pública en `COMPANY_GOOGLE_BUSINESS_URL=` dentro de `.env` para incluirla en el footer y en `sameAs` del JSON-LD.

## 7. Google Search Console y verificación de rastreo
- [ ] Verificar la propiedad del dominio en **Google Search Console**.
- [ ] Enviar `https://tu-dominio.com/sitemap.xml` y validar que `/robots.txt` sea accesible y apunte correctamente al sitemap.
- [ ] Validar el marcado estructurado (`Organization`, `WebSite` y `LocalBusiness` si hay dirección) en Rich Results Test y el enlace compartido (`og-image.jpg`) en depuradores de Open Graph / WhatsApp.

## 8. SSL/HTTPS, producción y encabezados de seguridad
- [ ] Activar certificado SSL/TLS válido en el hosting y configurar redirección permanente **301 HTTP → HTTPS** (y canónico con o sin `www`).
- [ ] Confirmar en el `.env` de producción:
  - `APP_ENV=production`
  - `APP_DEBUG=false`
  - `SESSION_SECURE_COOKIE=true`
- [ ] Confirmar que `.env` no está versionado ni accesible públicamente y ejecutar `php artisan config:cache`, `php artisan route:cache` y `php artisan view:cache`.
- [ ] Validar en producción los encabezados HTTP (`Strict-Transport-Security`, `Content-Security-Policy` con nonce por petición, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) y `Cache-Control: public, max-age=31536000, immutable` en `/videos/` y `/images/scroll-sequence*/`.

## 9. Analítica opcional (Google Analytics 4)
- [ ] Si se utilizará medición de visitas, crear la propiedad GA4 y configurar `COMPANY_ANALYTICS_ID=G-XXXXXXXXXX` en `.env`.
- [ ] Verificar en producción que antes de pulsar `ACEPTAR` no se cargue `gtag/js` ni se creen cookies `_ga*`, y que al revocar desde `CONFIGURAR COOKIES` se detenga el seguimiento y se eliminen las cookies `_ga*`.
- [ ] Si no se usará analítica, dejar `COMPANY_ANALYTICS_ID=` vacío (no se mostrará banner ni se cargarán scripts externos).

## 10. Normativa internacional
- [ ] Si CODEXAL atiende activamente a clientes ubicados fuera del Perú (por ejemplo, Unión Europea/EEE, Reino Unido o Estados Unidos), evaluar requisitos adicionales aplicables (RGPD/GDPR, ePrivacy, CCPA/CPRA, transferencias internacionales) junto con asesoría legal.

## 11. Reglas obligatorias si en el futuro se agregan formularios o ventas en línea
- [ ] **Consentimiento granular:** incorporar doble casilla sin premarcar (aceptación de Política de Privacidad/Términos y, separada, consentimiento para comunicaciones comerciales si aplica).
- [ ] **Evidencia server-side:** registrar en servidor la prueba de consentimiento (versión legal, marca de tiempo, alcance y trazabilidad) asociada a cada envío.
- [ ] **Protección anti-spam y abuso:** implementar honeypot, `throttle` (rate limiting por IP/clave en Laravel) y validación anti-bot/CAPTCHA antes de procesar solicitudes.
- [ ] **Comercio electrónico:** si se habilitan pagos o ventas en línea, incorporar términos de contratación electrónica, derecho de desistimiento/política de reembolso y comprobantes electrónicos conforme a SUNAT.
