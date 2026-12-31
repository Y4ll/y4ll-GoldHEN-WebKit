/**
 * GoldHEN Universal WebKit - Aplicación principal v0.2
 *
 * Rendimiento: el contenido de System/GoldHEN/Tools/Compatibilidad ya no se
 * construye al cargar la página — se registra y se renderiza la primera vez
 * que el usuario entra a esa sección (ver UI.registerSectionRenderer).
 */

(function () {
  "use strict";

  // Algunas versiones del navegador de PS4 no exponen `console` hasta que
  // hay un depurador remoto conectado. Referenciarlo sin comprobar puede
  // detener la ejecución del script completo.
  function safeLog() {
    if (typeof console !== "undefined" && console.log) {
      console.log.apply(console, arguments);
    }
  }

  function init() {
    UI.initNavigation();

    // Botones de acceso rápido en Home reutilizan la misma lógica de UI
    var actions = document.querySelectorAll(".action-btn");
    var i;
    for (i = 0; i < actions.length; i++) {
      actions[i].onclick = function () {
        UI.showSection(this.getAttribute("data-section"));
      };
    }

    var info = Detector.getSystemInfo();

    // Badge del header
    if (info.firmware) {
      UI.setBadge("FW " + info.firmware, "ok");
    } else if (info.isPS4) {
      UI.setBadge("PS4 (FW ?)", "warn");
    } else {
      UI.setBadge("No PS4", "error");
    }

    // Home (única sección que se pinta siempre, es la primera que se ve)
    UI.setText("home-fw", info.firmware || "No detectado");
    UI.setText("home-browser", info.webkit ? "WebKit " + info.webkit : "WebKit");

    if (info.isPS4 && info.firmware) {
      UI.setText("home-status", "Sistema detectado");
      UI.setText("home-message", "Firmware " + info.firmware + " detectado correctamente. Este entorno está optimizado para el navegador de PS4.");
    } else if (info.isPS4) {
      UI.setText("home-status", "PS4 detectada");
      UI.setText("home-message", "Se detectó una PS4 pero no se pudo leer la versión exacta del firmware.");
    } else {
      UI.setText("home-status", "Modo desarrollo");
      UI.setText("home-message", "No se detectó User-Agent de PS4. Estás viendo la interfaz en un navegador normal (modo desarrollo / pruebas).");
    }

    // Registrar el render de cada módulo, pero diferido hasta que se visite
    // esa sección — evita construir y parsear HTML que tal vez nunca se vea.
    UI.registerSectionRenderer("system", function () { SystemInfoModule.render(info); });
    UI.registerSectionRenderer("goldhen", function () { GoldHENModule.render(info); });
    UI.registerSectionRenderer("tools", function () { ToolsModule.render(info); });
    UI.registerSectionRenderer("compatibility", function () { CompatibilityModule.render(info); });

    // Sección inicial: al entrar directamente se activa GoldHEN (no Inicio).
    // Si el usuario ya había navegado antes y el navegador soporta
    // localStorage, se respeta la última sección visitada.
    var lastSection = Storage.available ? Storage.get("gh_last_section") : null;
    var initialSection = (lastSection && document.getElementById("section-" + lastSection)) ? lastSection : "goldhen";
    UI.showSection(initialSection);

    safeLog("[GoldHEN Universal v0.2] Inicializado", info);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
