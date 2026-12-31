/**
 * Módulo: Compatibilidad de Firmware
 */

var CompatibilityModule = (function () {
  "use strict";

  // Tabla orientativa (se actualizará con datos reales de pruebas)
  var table = [
    { fw: "9.00 - 11.02", note: "Cadenas WebKit maduras + GoldHEN estable" },
    { fw: "11.50 - 13.00", note: "Soporte bueno con hosts actualizados" },
    { fw: "13.02 - 13.52", note: "Cadenas Slopkit / Afterglow disponibles" },
    { fw: "14.00 - 14.02", note: "Soporte reciente, estabilidad variable" },
    { fw: "14.04 - 14.05", note: "Cadenas nuevas (2026), en mejora continua" }
  ];

  function render(info) {
    var html = "";
    var i;

    html += '<div class="info-row"><span class="label">Tu firmware</span>';
    html += '<span class="value ' + (info.firmware ? "ok" : "error") + '">';
    html += (info.firmware || "No detectado") + '</span></div>';

    html += '<div style="margin-top:16px;"></div>';

    for (i = 0; i < table.length; i++) {
      html += '<div class="info-row">';
      html += '<span class="label">' + table[i].fw + '</span>';
      html += '<span class="value">' + table[i].note + '</span>';
      html += '</div>';
    }

    html += '<div class="info-box" style="margin-top:20px;">';
    html += 'Esta tabla es orientativa. La compatibilidad real depende del host de exploit utilizado y de la versión de GoldHEN cargada.';
    html += '</div>';

    UI.setHTML("compat-info", html);
  }

  return {
    render: render
  };
})();
