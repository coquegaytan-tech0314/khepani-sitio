# DNS: qué cambiar y qué dejar (HostGator, `institutokhepani.com`)

NO cambiar los servidores de nombres (ns48/ns49.hostgator.mx). Todo se edita en la zona DNS de HostGator/cPanel.
Inventario del 8 dic 2026 (IP actual del hosting: 192.185.131.129).

## Orden
1. **Antes de tocar la raíz**, convertir `cpanel`, `ftp` y `webmail` (hoy CNAME -> institutokhepani.com) en registros **A -> 192.185.131.129**. Si no, dejarían de funcionar al mover la raíz.
2. En Firebase (Hosting > Agregar dominio personalizado > configuración avanzada) copiar el **TXT de verificación** (`hosting-site=khepani-guanajuato`) y agregarlo en `@`. Esperar a que el certificado quede listo.
3. Reemplazar el A de la raíz por los A que Firebase muestre (copiar exactos de la consola; la documentación de Firebase cita 199.36.158.100). Quitar cualquier AAAA.
4. `www`: borrar el CNAME `www -> institutokhepani.com` y poner lo que Firebase indique (A, o CNAME a khepani-guanajuato.web.app); en Firebase configurar `www` como redirección a la raíz.

## Cambiar
| Nombre | Hoy | Después |
|---|---|---|
| `@` A | 192.185.131.129 | valores A de Firebase |
| `www` CNAME | institutokhepani.com | lo que indique Firebase (A/CNAME) |
| `cpanel` CNAME | institutokhepani.com | A 192.185.131.129 |
| `ftp` CNAME | institutokhepani.com | A 192.185.131.129 |
| `webmail` CNAME | institutokhepani.com | A 192.185.131.129 |
| `@` TXT | (agregar) | `hosting-site=...` de Firebase (se suma, no reemplaza) |

## Dejar tal cual (correo de Google Workspace y utilidades)
- MX (5): 1 aspmx.l.google.com · 5 alt1.aspmx.l.google.com · 5 alt2.aspmx.l.google.com · 10 alt3.aspmx.l.google.com · 10 alt4.aspmx.l.google.com
- `@` TXT: `v=spf1 a mx include:websitewelcome.com ~all` · `google-site-verification=K_cPSU1q...` · `canva-site-verification=...` · `MS=ms11822569`
- `default._domainkey` TXT (DKIM)
- `correo` CNAME -> ghs.googlehosted.com.
- A -> 192.185.131.129: `mail`, `webdisk`, `autodiscover`, `autoconfig`, `whm`, `cpcalendars`, `cpcontacts`
- SRV `_autodiscover._tcp` -> cpanelemaildiscovery.cpanel.net.
- TXT `_acme-challenge` (inofensivo)
- NS hostgator.mx

Nota: el SPF `a mx` incluye la IP de la raíz; después del cambio, `a` apuntará a Firebase. Google Workspace sigue cubierto por el `mx`; si algún formulario de WordPress enviaba correo desde HostGator, conviene `ip4:192.185.131.129` en el SPF (opcional).

## Reversa
Volver los A de `@` (y `www`) a 192.185.131.129. Mantener el plan de HostGator mientras tanto.
