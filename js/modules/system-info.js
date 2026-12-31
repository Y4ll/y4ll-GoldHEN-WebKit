/**
 * Módulo: Información del Sistema
 */

var SystemInfoModule = (function () {
  "use strict";

  function render(info) {
    var html = "";

    html += row("Firmware", info.firmware || "No detectado", info.firmware ? "ok" : "error");
    html += row("Es PS4", info.isPS4 ? "Sí" : "No", info.isPS4 ? "ok" : "warning");
    html += row("WebKit", info.webkit || "Desconocido");
    html += row("Plataforma", info.platform);
    html += row("Idioma", info.language);
    html += row("Resolución", info.screen.width + " x " + info.screen.height);

    if (info.capabilities) {
      html += row("localStorage", info.capabilities.localStorage ? "Disponible" : "No disponible",
        info.capabilities.localStorage ? "ok" : "warning");
      html += row("AppCache", info.capabilities.appCache ? "Disponible" : "No disponible",
        info.capabilities.appCache ? "ok" : "warning");
      html += row("Web Workers", info.capabilities.webWorkers ? "Disponible" : "No disponible",
        info.capabilities.webWorkers ? "ok" : "warning");
    }

    UI.setHTML("system-info", html);
  }

  function row(label, value, type) {
    var cls = type ? " value " + type : " value";
    return '<div class="info-row"><span class="label">' + label +
           '</span><span class="' + cls + '">' + value + '</span></div>';
  }

  return {
    render: render
  };
})();
