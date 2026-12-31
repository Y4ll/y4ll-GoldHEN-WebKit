/**
 * GoldHEN Universal WebKit - Aplicación principal v0.2
 */

(function () {
  "use strict";

  function init() {
    UI.initNavigation();

    // Botones de acceso rápido en Home
    var actions = document.querySelectorAll(".action-btn");
    var i;
    for (i = 0; i < actions.length; i++) {
      actions[i].onclick = function () {
        var section = this.getAttribute("data-section");
        if (section) {
          UI.showSection(section);
          // Marcar botón de navegación correspondiente
          var navBtns = document.querySelectorAll(".nav-btn");
          var j;
          for (j = 0; j < navBtns.length; j++) {
            navBtns[j].className = navBtns[j].className.replace(" active", "");
            if (navBtns[j].getAttribute("data-section") === section) {
              navBtns[j].className += " active";
            }
          }
        }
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

    // Home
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
      UI.setText("home-message", "No se detectó User-Agent de PS4. Estás viendo la interfaz en un navegador normal (modo desarrollo / pruebas).",);
    }

    // Módulos
    SystemInfoModule.render(info);
    GoldHENModule.render(info);
    ToolsModule.render(info);
    CompatibilityModule.render(info);

    console.log("[GoldHEN Universal v0.2] Inicializado", info);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
