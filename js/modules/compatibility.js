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
    var html = "";
    var i;

    html += '<div class="info-row">';
    html += '<span class="label">Tu firmware</span>';
    html += '<span class="value ' + (info.firmware ? "ok" : "error") + '">';
    html += (info.firmware || "No detectado") + '</span></div>';

    html += '<div style="height:12px;"></div>';

    for (i = 0; i < table.length; i++) {
      html += '<div class="info-row">';
      html += '<span class="label">' + table[i].range + '</span>';
      html += '<span class="value">' + table[i].status + ' — ' + table[i].note + '</span>';
      html += '</div>';
    }

    html += '<div class="info-box" style="margin-top:18px;">';
    html += 'Esta tabla es orientativa. La compatibilidad real depende del <strong>host de exploit</strong> utilizado y de la versión de GoldHEN cargada. Este proyecto no ejecuta exploits.';
    html += '</div>';

    UI.setHTML("compat-info", html);
  }

  return {
    render: render
  };
})();
