/**
 * Módulo: Compatibilidad de Firmware
 */

var CompatibilityModule = (function () {
  "use strict";

  var table = [
    { range: "9.00 – 11.02", status: "Maduro", note: "Cadenas WebKit estables + GoldHEN consolidado" },
    { range: "11.50 – 13.00", status: "Bueno", note: "Hosts actualizados disponibles" },
    { range: "13.02 – 13.52", status: "Bueno", note: "Slopkit / Afterglow y variantes" },
    { range: "14.00 – 14.02", status: "Reciente", note: "Soporte añadido en 2026, estabilidad variable" },
    { range: "14.04 – 14.05", status: "Nuevo", note: "Cadenas nuevas (dic 2026), en mejora continua" }
  ];

  function render(info) {
    var parts = [];
    var i;

    parts.push(
      '<div class="info-row"><span class="label">Tu firmware</span>' +
      '<span class="value ' + (info.firmware ? "ok" : "error") + '">' +
      (info.firmware || "No detectado") + '</span></div>' +
      '<div style="height:12px;"></div>'
    );

    for (i = 0; i < table.length; i++) {
      parts.push(
        '<div class="info-row"><span class="label">' + table[i].range + '</span>' +
        '<span class="value">' + table[i].status + ' — ' + table[i].note + '</span></div>'
      );
    }

    parts.push(
      '<div class="info-box" style="margin-top:18px;">' +
      'Esta tabla es orientativa. La compatibilidad real depende del <strong>host de exploit</strong> utilizado y de la versión de GoldHEN cargada. Este proyecto no ejecuta exploits.' +
      '</div>'
    );

    UI.setHTML("compat-info", parts.join(""));
  }

  return {
    render: render
  };
})();
