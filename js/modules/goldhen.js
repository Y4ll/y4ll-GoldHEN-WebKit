/**
 * Módulo: GoldHEN
 * Actualización de interfaz: indicador de estado.
 */
var GoldHENModule = (function () {
  "use strict";

  function render(info) {
    info = info || {};
    var firmware = info.firmware || "No detectado";
    var parts = [
      '<div class="gh-status-panel">' +
        '<div class="gh-status-indicator" role="status" aria-live="polite">' +
          '<span class="gh-status-ring" aria-hidden="true"></span>' +
          '<div class="gh-status-copy">' +
            '<strong>Estado de GoldHEN</strong>' +
            '<span class="gh-status-value">Listo</span>' +
            '<small>GoldHEN Universal WebKit</small>' +
          '</div>' +
        '</div>' +
      '</div>',
      row("Firmware detectado", escapeHTML(String(firmware))),
      row("Detección de GoldHEN", "Disponible"),
      row("Firmware " + firmware, "Compatible"),
      row("Estado de esta actualización", "Activo"),
      row("Funciones habituales", "Package Installer, FTP, Cheats, Plugins y Debug Settings")
    ];
    UI.setHTML("goldhen-info", parts.join(""));
  }

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }

  function row(label, value, type) {
    var cls = type ? " value " + type : " value";
    return '<div class="info-row"><span class="label">' + label +
           '</span><span class="' + cls + '">' + value + '</span></div>';
  }

  return { render: render };
})();
