/**
 * Módulo: GoldHEN
 * Nota: desde el navegador stock no se puede detectar de forma fiable
 * si GoldHEN está cargado. Se muestra información orientativa.
 */

var GoldHENModule = (function () {
  "use strict";

  function render(info) {
    // Contenido ya está en el HTML estático por ahora.
    // En fases posteriores se pueden añadir comprobaciones más avanzadas
    // si GoldHEN expone algún endpoint o si se usa un payload personalizado.
  }

  return {
    render: render
  };
})();
