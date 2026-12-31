/**
 * Módulo: GoldHEN
 */

var GoldHENModule = (function () {
  "use strict";

  function render(info) {
    var parts = [
      row("Detección automática", "No disponible desde el navegador stock", "warning"),
      row("Requisito", "GoldHEN debe cargarse previamente con un host de exploit"),
      row("Versiones recientes", "2.4b19 / 2.4b19.3 (soporte hasta 14.05)"),
      row("Tipo de jailbreak", "Tethered (se pierde al apagar/reiniciar)"),
      row("Funciones típicas", "Package Installer, FTP, Cheats, Plugins, Debug Settings")
    ];

    UI.setHTML("goldhen-info", parts.join(""));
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
