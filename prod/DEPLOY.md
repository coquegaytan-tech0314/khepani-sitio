# Sitio de producción · institutokhepani.com

Fuente: `site/` (HTML/CSS/JS estáticos, sin paso de compilación). `dist/` se arma con `bash prod/build.sh` (copia `site/`, las fotos que se usan desde `propuestas/photos/` y, opcionalmente, los PDF heredados).
Proyecto Firebase: **khepani-guanajuato** (nunca `rentasbvg-50a41`).

## Vista previa (no toca el sitio en vivo)
```
LEGACY_DOCS=/ruta/a/legacy-docs bash prod/build.sh
firebase hosting:channel:deploy lanzamiento --only khepani-guanajuato --project khepani-guanajuato --expires 30d
```

## Salida a producción (solo cuando Koke lo apruebe y el DNS esté listo; ver DNS-CUTOVER.md)
```
bash prod/build.sh
firebase deploy --only hosting --project khepani-guanajuato
```
Luego, en la consola de Firebase > Hosting, agrega `institutokhepani.com` (configuración avanzada) y `www.institutokhepani.com` (redirigir a la raíz).

## Interruptor del chat
`site/site-config.js` -> `chatEnabled: true | false`.
- `false`: se oculta el chat (sección, menú y pie) y nunca se llama a la IA (xAI). El formulario «Agendar cita» por WhatsApp sigue funcionando.
- Para aplicarlo rápido: edita el archivo, `bash prod/build.sh` y `firebase deploy --only hosting --project khepani-guanajuato`.
- HTML/CSS/JS se sirven con `Cache-Control: no-cache` y el service worker usa red primero para ellos: el cambio se ve en la siguiente carga.

## Editar con el sitio en vivo
Edita `site/`, haz `build`, despliega primero a un canal de vista previa y luego a vivo. Reversión: consola de Firebase > Hosting > Historial de versiones > «Revertir».

## CORS del asistente
La Cloud Function `asistente` ya permite `https://institutokhepani.com` y `https://www.institutokhepani.com` (verificado). En las URLs `*.web.app` de vista previa la IA responde 403 y el chat usa su respuesta local; es lo esperado.
