/* Instituto Khépani · configuración del sitio.
 *
 * INTERRUPTOR DEL CHAT («Pregúntale a Khépani»):
 *   chatEnabled: true  -> el chat está visible y usa la IA (xAI).
 *   chatEnabled: false -> se oculta el chat (sección, menú y pie) y nunca se llama a la IA.
 *                         El formulario «Agendar cita» (WhatsApp) sigue funcionando.
 * Para apagarlo: cambia true por false, y despliega (ver prod/DEPLOY.md).
 */
window.KHEPANI_CONFIG = { chatEnabled: true };
if (window.KHEPANI_CONFIG.chatEnabled === false) {
  document.documentElement.classList.add("chat-off");
}
