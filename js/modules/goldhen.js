/**
 * Módulo: GoldHEN
 */

var GoldHENModule = (function () {
  "use strict";

  function render(info) {
    var html = "";

    html += row("Detección automática", "No disponible desde el navegador stock", "warning");
    html += row("Requisito", "GoldHEN debe cargarse previamente con un host de exploit");
    html += row("Versiones recientes", "2.4b19 / 2.4b19.3 (soporte hasta 14.05)");
    html += row("Tipo de jailbreak", "Tethered (se pierde al apagar/reiniciar)");
    html += row("Funciones típicas", "Package Installer, FTP, Cheats, Plugins, Debug Settings");

    UI.setHTML("goldhen-info", html);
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
