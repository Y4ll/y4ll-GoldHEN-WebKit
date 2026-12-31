/**
 * Módulo: Herramientas
 * Lista dinámica de módulos según firmware
 */

var ToolsModule = (function () {
  "use strict";

  // Catálogo de módulos (se irá ampliando)
  var catalog = [
    {
      id: "sysinfo",
      name: "Información del Sistema",
      description: "Muestra firmware, capacidades del navegador y datos básicos de la consola.",
      version: "1.0",
      minFw: 0,
      maxFw: 9999,
      requiresGoldHEN: false,
      status: "stable"
    },
    {
      id: "compat",
      name: "Tabla de Compatibilidad",
      description: "Información orientativa sobre rangos de firmware y estado de las cadenas conocidas.",
      version: "1.0",
      minFw: 0,
      maxFw: 9999,
      requiresGoldHEN: false,
      status: "stable"
    },
    {
      id: "payload-info",
      name: "Guía de Payloads",
      description: "Información sobre cómo cargar GoldHEN y qué hosts son recomendados por rango de firmware.",
      version: "0.1",
      minFw: 900,
      maxFw: 1405,
      requiresGoldHEN: false,
      status: "experimental"
    },
    {
      id: "debug-helpers",
      name: "Utilidades de Debug",
      description: "Herramientas ligeras de diagnóstico para el entorno WebKit (próximamente).",
      version: "0.0",
      minFw: 0,
      maxFw: 9999,
      requiresGoldHEN: true,
      status: "soon"
    },
    {
      id: "module-loader",
      name: "Cargador de Módulos",
      description: "Sistema para añadir y ejecutar módulos externos de forma segura.",
      version: "0.0",
      minFw: 0,
      maxFw: 9999,
      requiresGoldHEN: false,
      status: "soon"
    }
  ];

  function render(info) {
    var fw = info.firmwareNum || 0;
    var parts = [];
    var i, mod, compatible, statusClass, statusText, meta;

    for (i = 0; i < catalog.length; i++) {
      mod = catalog[i];
      compatible = (fw === 0) || (fw >= mod.minFw && fw <= mod.maxFw);

      if (mod.status === "stable") {
        statusClass = "stable";
        statusText = "Estable";
      } else if (mod.status === "experimental") {
        statusClass = "experimental";
        statusText = "Experimental";
      } else {
        statusClass = "soon";
        statusText = "Próximamente";
      }

      meta = "v" + mod.version;
      if (mod.requiresGoldHEN) {
        meta += " · Requiere GoldHEN";
      }
      if (mod.minFw > 0 || mod.maxFw < 9999) {
        meta += " · FW " + formatFw(mod.minFw) + " – " + formatFw(mod.maxFw);
      }

      parts.push(
        '<div class="module-item' + (compatible && mod.status !== "soon" ? "" : " disabled") + '">' +
        '<div class="module-header">' +
        '<span class="module-name">' + mod.name + '</span>' +
        '<span class="module-status ' + statusClass + '">' + statusText + '</span>' +
        '</div>' +
        '<div class="module-desc">' + mod.description + '</div>' +
        '<div class="module-meta">' + meta + '</div>' +
        '</div>'
      );
    }

    if (catalog.length === 0) {
      parts.push('<div class="module-item disabled"><div class="module-name">Sin módulos</div><div class="module-desc">Aún no hay herramientas registradas.</div></div>');
    }

    UI.setHTML("tools-list", parts.join(""));
  }

  function formatFw(num) {
    if (num === 0) return "0.00";
    if (num >= 9999) return "+";
    var major = Math.floor(num / 100);
    var minor = num % 100;
    return major + "." + (minor < 10 ? "0" + minor : minor);
  }

  return {
    render: render,
    catalog: catalog
  };
})();
