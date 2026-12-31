/**
 * GoldHEN Universal WebKit - UI Controller
 * Navegación y gestión de secciones
 */

var UI = (function () {
  "use strict";

  function initNavigation() {
    var buttons = document.querySelectorAll(".nav-btn");
    var i;

    for (i = 0; i < buttons.length; i++) {
      buttons[i].onclick = function () {
        var section = this.getAttribute("data-section");
        showSection(section);

        // Actualizar botones activos
        var all = document.querySelectorAll(".nav-btn");
        var j;
        for (j = 0; j < all.length; j++) {
          all[j].className = all[j].className.replace(" active", "");
        }
        this.className += " active";
      };
    }
  }

  function showSection(id) {
    var sections = document.querySelectorAll(".section");
    var i;
    for (i = 0; i < sections.length; i++) {
      sections[i].className = sections[i].className.replace(" active", "");
    }

    var target = document.getElementById("section-" + id);
    if (target) {
      target.className += " active";
    }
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
    showSection: showSection,
    setText: setText,
    setHTML: setHTML,
    setBadge: setBadge
  };
})();
