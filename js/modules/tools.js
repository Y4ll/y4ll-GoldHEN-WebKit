/**
 * Módulo: Herramientas
 * Arquitectura preparada para añadir módulos independientes
 */

var ToolsModule = (function () {
  "use strict";

  // Lista de módulos futuros
  var modules = [
    // Ejemplo de estructura de módulo:
    // {
    //   name: "Nombre",
    //   description: "Descripción",
    //   version: "1.0",
    //   minFirmware: 900,
    //   maxFirmware: 1405,
    //   requiresGoldHEN: true,
    //   status: "stable"
    // }
  ];

  function render(info) {
    // Por ahora se muestra el mensaje estático del HTML.
    // Aquí se generará dinámicamente la lista de módulos disponibles
    // según el firmware detectado.
  }

  return {
    render: render,
    modules: modules
  };
})();
