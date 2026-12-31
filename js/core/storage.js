/**
 * GoldHEN Universal WebKit - Storage helper
 * localStorage con fallback seguro para PS4
 */

var Storage = (function () {
  "use strict";

  var available = false;

  try {
    if (window.localStorage) {
      localStorage.setItem("__test", "1");
      localStorage.removeItem("__test");
      available = true;
    }
  } catch (e) {
    available = false;
  }

  function get(key, defaultValue) {
    if (!available) return defaultValue || null;
    try {
      var val = localStorage.getItem(key);
      return val !== null ? val : (defaultValue || null);
    } catch (e) {
      return defaultValue || null;
    }
  }

  function set(key, value) {
    if (!available) return false;
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (e) {
      return false;
    }
  }

  function remove(key) {
    if (!available) return false;
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  }

  return {
    available: available,
    get: get,
    set: set,
    remove: remove
  };
})();
