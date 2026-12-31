/**
 * GoldHEN Universal WebKit - Aplicación principal
 */

(function () {
  "use strict";

  function init() {
    // Inicializar navegación
    UI.initNavigation();

    // Detectar sistema
    var info = Detector.getSystemInfo();

    // Actualizar header
    if (info.firmware) {
      UI.setBadge("FW " + info.firmware, "ok");
    } else if (info.isPS4) {
      UI.setBadge("PS4 (FW ?)", "warn");
    } else {
      UI.setBadge("No PS4", "error");
    }

    // Actualizar Home
    UI.setText("home-fw", info.firmware || "No detectado");
    UI.setText("home-browser", info.webkit ? "WebKit " + info.webkit : "WebKit");

    if (info.isPS4) {
      UI.setText("home-status", "Sistema detectado");
      UI.setText("home-message", "Firmware detectado correctamente. Este entorno está optimizado para el navegador de PS4.");
    } else {
      UI.setText("home-status", "Entorno de desarrollo");
      UI.setText("home-message", "No se detectó un User-Agent de PS4. Estás viendo la interfaz en un navegador normal (modo desarrollo).");
    }

    // Renderizar módulos
    SystemInfoModule.render(info);
    GoldHENModule.render(info);
    ToolsModule.render(info);
    CompatibilityModule.render(info);

    console.log("[GoldHEN Universal] Inicializado", info);
  }

  // Arrancar cuando el DOM esté listo
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
