/**
 * GoldHEN Universal WebKit - UI Controller
 * Navegación, gestión de secciones y render perezoso.
 *
 * Optimizado para el navegador WebKit de PS4 (sin JIT, memoria limitada):
 * - Las secciones solo renderizan su contenido la primera vez que se
 *   muestran, en lugar de construir todo el HTML en el arranque.
 * - Los NodeList de navegación se cachean una sola vez.
 */

var UI = (function () {
  "use strict";

  var navButtons = null;
  var sections = null;
  var renderers = {};   // id de sección -> función de render (se ejecuta una sola vez)
  var rendered = {};     // id de sección -> ya renderizada
  var currentSection = "home";

  function getNavButtons() {
    if (!navButtons) {
      navButtons = document.querySelectorAll(".nav-btn");
    }
    return navButtons;
  }

  function getSections() {
    if (!sections) {
      sections = document.querySelectorAll(".section");
    }
    return sections;
  }

  function initNavigation() {
    var buttons = getNavButtons();
    var i;

    for (i = 0; i < buttons.length; i++) {
      buttons[i].onclick = (function (btn) {
        return function () {
          showSection(btn.getAttribute("data-section"));
        };
      })(buttons[i]);
    }
  }

  // Registra una función que renderiza el contenido de una sección.
  // Se ejecuta diferida: solo cuando el usuario entra a esa sección por
  // primera vez, no en el arranque de la app.
  function registerSectionRenderer(id, fn) {
    renderers[id] = fn;
  }

  function showSection(id) {
    if (!id) return;

    var sects = getSections();
    var i;
    for (i = 0; i < sects.length; i++) {
      sects[i].className = sects[i].className.replace(" active", "");
    }

    var target = document.getElementById("section-" + id);
    if (target) {
      target.className += " active";
    }

    // Sincronizar botones de navegación activos (nav + accesos rápidos)
    var buttons = getNavButtons();
    for (i = 0; i < buttons.length; i++) {
      buttons[i].className = buttons[i].className.replace(" active", "");
      if (buttons[i].getAttribute("data-section") === id) {
        buttons[i].className += " active";
      }
    }

    currentSection = id;

    // Render perezoso: construir el contenido solo la primera vez
    if (!rendered[id] && typeof renderers[id] === "function") {
      renderers[id]();
      rendered[id] = true;
    }

    if (Storage.available) {
      Storage.set("gh_last_section", id);
    }
  }

  function getCurrentSection() {
    return currentSection;
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) {
      el.textContent = text;
    }
  }

  function setHTML(id, html) {
    var el = document.getElementById(id);
    if (el) {
      el.innerHTML = html;
    }
  }

  function setBadge(text, type) {
    var badge = document.getElementById("fw-badge");
    if (!badge) return;

    badge.textContent = text;

    if (type === "ok") {
      badge.style.borderColor = "#4caf50";
      badge.style.color = "#4caf50";
    } else if (type === "warn") {
      badge.style.borderColor = "#ffb74d";
      badge.style.color = "#ffb74d";
    } else if (type === "error") {
      badge.style.borderColor = "#ef5350";
      badge.style.color = "#ef5350";
    }
  }

  return {
    initNavigation: initNavigation,
    registerSectionRenderer: registerSectionRenderer,
    showSection: showSection,
    getCurrentSection: getCurrentSection,
    setText: setText,
    setHTML: setHTML,
    setBadge: setBadge
  };
})();
