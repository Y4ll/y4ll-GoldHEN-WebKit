/**
 * Módulo: Información del Sistema
 */

var SystemInfoModule = (function () {
  "use strict";

  function render(info) {
    // Construir con array + join: en motores JS sin JIT (como el WebKit de
    // PS4) la concatenación repetida con += es notablemente más lenta que
    // acumular trozos y unirlos una sola vez al final.
    var parts = [];

    parts.push(row("Firmware", info.firmware || "No detectado", info.firmware ? "ok" : "error"));
    parts.push(row("Es PS4", info.isPS4 ? "Sí" : "No", info.isPS4 ? "ok" : "warning"));
    parts.push(row("WebKit", info.webkit || "Desconocido"));
    parts.push(row("Plataforma", info.platform));
    parts.push(row("Idioma", info.language));
    parts.push(row("Resolución", info.screen.width + " x " + info.screen.height));

    if (info.capabilities) {
      parts.push(row("localStorage", info.capabilities.localStorage ? "Disponible" : "No disponible",
        info.capabilities.localStorage ? "ok" : "warning"));
      parts.push(row("AppCache", info.capabilities.appCache ? "Disponible" : "No disponible",
        info.capabilities.appCache ? "ok" : "warning"));
      parts.push(row("Web Workers", info.capabilities.webWorkers ? "Disponible" : "No disponible",
        info.capabilities.webWorkers ? "ok" : "warning"));
    }

    UI.setHTML("system-info", parts.join(""));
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
