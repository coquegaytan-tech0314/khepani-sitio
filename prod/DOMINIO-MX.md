# Nuevo dominio: institutokhepani.mx (sustituye a institutokhepani.com, sin acceso a HostGator)

Estado al 8 dic 2026: **disponible**. Whois de NIC México (whois.mx, puerto 43, consulta `=institutokhepani.mx`) respondió `Disponible/Available`.
No se ha comprado nada.

## Cambios preparados en el sitio (sin desplegar)
- `site/index.html`: canonical, `og:url`, `og:image` y JSON-LD (`url`, `logo`, `image`) -> `https://institutokhepani.mx/...`
- `site/aviso-de-privacidad/index.html`: canonical -> `https://institutokhepani.mx/aviso-de-privacidad/`
- `site/sitemap.xml`, `site/robots.txt`: URLs -> `https://institutokhepani.mx/...`
- Los correos `@institutokhepani.com` (contacto@, secundaria@, preparatoria@) **no se cambian**: el correo sigue en Google Workspace del dominio .com.
- `prod/asistente-cors-institutokhepani.mx.patch`: agrega `https://institutokhepani.mx` y `https://www.institutokhepani.mx` a `ALLOWED_ORIGINS` de la Cloud Function `asistente` (`functions/lib/asistente.js`, copia local en `/workspace/khepani-chatbot/asistente`; no está en este repo). **No desplegado.** Hoy la función responde 403 a esos orígenes (preflight OPTIONS verificado).

## Firebase Hosting (proyecto khepani-guanajuato), después de comprar el dominio
1. Registrar el dominio en el registrador elegido y entrar a su panel de DNS.
2. Firebase Console > Hosting > Agregar dominio personalizado > `institutokhepani.mx` > **Configuración avanzada**.
   - Agregar el TXT de propiedad `hosting-site=khepani-guanajuato` en `@`.
   - Completar el reto ACME (TXT en `_acme-challenge`) y esperar a que el certificado quede listo.
3. Apuntar el dominio: registros **A** en `@` con los valores que muestre Firebase (la documentación cita 199.36.158.100; copiar exactos de la consola). No dejar AAAA de otro proveedor.
4. `www`: en Firebase, agregar `www.institutokhepani.mx` marcando **"Redirigir a un dominio existente"** -> `institutokhepani.mx`. En el DNS, `www` con los A (o CNAME) que indique Firebase.
5. Si el DNS está en Cloudflare: dejar los registros **DNS only (nube gris)** mientras Firebase verifica y emite el certificado.
6. Cuando el estado sea "Conectado", desplegar el sitio a vivo solo con aprobación de Koke, y desplegar la función `asistente` con el parche CORS.
