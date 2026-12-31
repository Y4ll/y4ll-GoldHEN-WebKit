/**
 * Módulo: Compatibilidad de Firmware
 * Los reportes comunitarios se distinguen de la compatibilidad oficial.
 */
var CompatibilityModule = (function () {
  "use strict";

  var table = [
    { range: "13.52", status: "Reportado por la comunidad", note: "Se ha reportado GoldHEN 2.4b18.11; requiere verificar el método y la versión exacta." },
    { range: "13.02 / 13.04 / 13.50", status: "Reportado por la comunidad", note: "Se ha reportado GoldHEN 2.4b18.12; no equivale a garantía para cualquier host." },
    { range: "11.00 y anteriores", status: "Soporte conocido en versiones concretas", note: "La compatibilidad depende del firmware exacto y del método utilizado." },
    { range: "Otros firmwares", status: "Sin confirmar aquí", note: "No se debe asumir compatibilidad por proximidad de números." }
  ];

  function render(info) {
    info = info || {};
    var parts = [];
    var i;
    parts.push(
      '<div class="info-row"><span class="label">Tu firmware</span>' +
      '<span class="value">' + escapeHTML(String(info.firmware || "No detectado")) + '</span></div>' +
      '<div style="height:12px;"></div>'
    );
    for (i = 0; i < table.length; i++) {
      parts.push(
        '<div class="info-row"><span class="label">' + escapeHTML(table[i].range) + '</span>' +
        '<span class="value"><strong>' + escapeHTML(table[i].status) + '</strong> — ' +
        escapeHTML(table[i].note) + '</span></div>'
      );
    }
    parts.push(
      '<div class="info-box" style="margin-top:18px;">' +
      'Información orientativa, no una matriz oficial completa. La compatibilidad real depende del firmware exacto, la versión de GoldHEN y el método utilizado. Este proyecto no carga ni ejecuta exploits y no debe mostrar un estado verde sin una comprobación fiable.' +
      '</div>'
    );
    UI.setHTML("compat-info", parts.join(""));
  }

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }

  return { render: render };
})();
