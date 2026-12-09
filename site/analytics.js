/* Instituto Khépani · eventos propios de Google Analytics 4 (G-F2BZ99RS38).
 *
 * La etiqueta base (gtag.js) va en el <head> de cada página. Este archivo solo
 * registra acciones: abrir el asistente, preguntas al asistente, citas,
 * clics a WhatsApp y visitas a la sección de inscripciones.
 *
 * PRIVACIDAD: nunca se envía el texto de las preguntas del chat ni datos del
 * formulario de cita (nombres, teléfono, etc.). Solo se cuentan las acciones.
 *
 * Eventos:
 *   chatbot_abrir      una vez por carga: la sección «Pregúntale a Khépani» se ve en pantalla,
 *                      se toca un enlace hacia ella, o se envía la primera pregunta.
 *   chatbot_pregunta   cada pregunta enviada al asistente (formulario o sugerencias).
 *   agendar_cita       clic en un enlace/botón «Agendar cita» que lleva al formulario #cita.
 *   whatsapp_click     clic en cualquier enlace wa.me / WhatsApp, o «Abrir WhatsApp» del
 *                      formulario de cita cuando los datos son válidos y se abre WhatsApp.
 *   inscripciones_ver  una vez por carga: el encabezado de «Inscripciones» (#inscripciones) se ve
 *                      en pantalla o se toca un enlace hacia ella.
 */
(function () {
  "use strict";
  if (window.__khepaniGA) return;
  window.__khepaniGA = true;

  function evento(nombre, params) {
    try {
      if (typeof window.gtag === "function") window.gtag("event", nombre, params || {});
    } catch (err) { /* la analítica nunca debe romper el sitio */ }
  }

  var pagina = location.pathname;
  var chatAbierto = false;
  function abrirChat(origen) {
    if (chatAbierto) return;
    chatAbierto = true;
    evento("chatbot_abrir", { origen: origen });
  }

  var inscripcionesVistas = false;
  function verInscripciones(origen) {
    if (inscripcionesVistas) return;
    inscripcionesVistas = true;
    evento("inscripciones_ver", { origen: origen });
  }

  function destinoHash(a) {
    try {
      var u = new URL(a.getAttribute("href") || "", location.href);
      if (u.origin !== location.origin) return "";
      if (u.pathname.replace(/index\.html$/, "") !== pagina.replace(/index\.html$/, "")) return "";
      return u.hash;
    } catch (err) { return ""; }
  }

  function esWhatsApp(a) {
    var href = a.getAttribute("href") || "";
    return /^(https?:)?\/\/(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com)\//i.test(href) || /^whatsapp:/i.test(href);
  }

  /* Clics (fase de captura: se registra aunque otro script detenga el evento). */
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || typeof t.closest !== "function") return;

    var a = t.closest("a[href]");
    if (a) {
      if (esWhatsApp(a)) evento("whatsapp_click", { origen: a.hasAttribute("data-cita-abrir") ? "cita" : "enlace" });
      var hash = destinoHash(a);
      if (hash === "#preguntale") abrirChat("enlace");
      if (hash === "#inscripciones") verInscripciones("enlace");
      if (hash === "#cita") evento("agendar_cita", { origen: "enlace" });
    }
    if (t.closest(".chip--cita")) evento("agendar_cita", { origen: "chat" });
  }, true);

  /* Preguntas al asistente: cada burbuja nueva del usuario en la conversación
     corresponde a una pregunta que sí se envió (enviar() ignora vacías o repetidas). */
  var thread = document.querySelector("[data-thread]");
  if (thread && "MutationObserver" in window) {
    new MutationObserver(function (cambios) {
      cambios.forEach(function (c) {
        for (var i = 0; i < c.addedNodes.length; i++) {
          var n = c.addedNodes[i];
          if (n.nodeType === 1 && n.classList && n.classList.contains("bubble--user")) {
            abrirChat("pregunta");
            evento("chatbot_pregunta");
          }
        }
      });
    }).observe(thread, { childList: true });
  }

  /* «Abrir WhatsApp» del formulario de cita: es un botón de envío. El script del
     asistente valida los datos y, solo si son válidos, oculta el formulario y
     muestra el panel «Listo para enviar» y abre WhatsApp. Contamos ese cambio. */
  var listo = document.querySelector("[data-cita-listo]");
  var formCita = document.querySelector("[data-cita-form]");
  if (listo && formCita && "MutationObserver" in window) {
    var ultimo = 0;
    new MutationObserver(function () {
      if (!listo.hidden && formCita.hidden && Date.now() - ultimo > 1000) {
        ultimo = Date.now();
        evento("whatsapp_click", { origen: "formulario_cita" });
      }
    }).observe(listo, { attributes: true, attributeFilter: ["hidden"] });
  }

  /* Secciones vistas en pantalla. */
  if ("IntersectionObserver" in window) {
    /* Se observa el encabezado de cada sección (pequeño), no la sección completa:
       en celular «Inscripciones» mide varias pantallas y nunca llegaría al 25 %. */
    function encabezado(id) {
      var sec = document.getElementById(id);
      return sec ? (sec.querySelector(".section__head, h2") || sec) : null;
    }
    var vigiladas = [
      [encabezado("preguntale"), function () { abrirChat("seccion_visible"); }],
      [encabezado("inscripciones"), function () { verInscripciones("seccion_visible"); }]
    ];
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        vigiladas.forEach(function (v) {
          if (v[0] === e.target) { v[1](); io.unobserve(e.target); }
        });
      });
    }, { threshold: [0, 0.5, 1] });
    vigiladas.forEach(function (v) {
      if (v[0]) io.observe(v[0]);
    });
  }
})();
