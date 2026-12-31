/**
 * GoldHEN Universal WebKit - Detector de Firmware y Capacidades
 * Optimizado para el navegador WebKit de PS4
 */

var Detector = (function () {
  "use strict";

  function parseUserAgent() {
    var ua = navigator.userAgent || "";
    var result = {
      isPS4: false,
      firmware: null,
      firmwareNum: 0,
      webkit: null,
      raw: ua
    };

    // Detectar PS4
    if (ua.indexOf("PlayStation 4") !== -1 || ua.indexOf("PlayStation; PlayStation 4") !== -1) {
      result.isPS4 = true;
    }

    // Extraer firmware: PlayStation 4/14.00 o PlayStation 4 14.00
    var m = ua.match(/PlayStation\s*4[\/\s](\d+)\.(\d+)/i);
    if (m) {
      var major = parseInt(m[1], 10);
      var minor = parseInt(m[2], 10);
      result.firmware = major + "." + (minor < 10 ? "0" + minor : minor);
      // Normalizar número: 14.00 -> 1400, 9.00 -> 900, 13.52 -> 1352
      result.firmwareNum = major * 100 + minor;
    }

    // Extraer versión WebKit
    var wk = ua.match(/AppleWebKit\/([\d.]+)/i);
    if (wk) {
      result.webkit = wk[1];
    }

    return result;
  }

  function getCapabilities() {
    var caps = {
      localStorage: false,
      sessionStorage: false,
      appCache: false,
      webWorkers: false,
      json: false,
      querySelector: false
    };

    try {
      caps.localStorage = !!window.localStorage;
    } catch (e) {}

    try {
      caps.sessionStorage = !!window.sessionStorage;
    } catch (e) {}

    try {
      caps.appCache = !!window.applicationCache;
    } catch (e) {}

    try {
      caps.webWorkers = !!window.Worker;
    } catch (e) {}

    try {
      caps.json = !!window.JSON;
    } catch (e) {}

    try {
      caps.querySelector = !!document.querySelector;
    } catch (e) {}

    return caps;
  }

  function getSystemInfo() {
    var info = parseUserAgent();
    info.capabilities = getCapabilities();
    info.platform = navigator.platform || "unknown";
    info.language = navigator.language || "unknown";
    info.screen = {
      width: screen.width || 0,
      height: screen.height || 0
    };n    return info;
  }

  return {
    parseUserAgent: parseUserAgent,
    getCapabilities: getCapabilities,
    getSystemInfo: getSystemInfo
  };
})();
