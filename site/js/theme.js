// Theme choice for the static website: System, Hell or Dunkel.
//
// Loaded in <head> without defer, so a stored choice applies before the first
// paint. It sets data-theme on <html>, which tokens.css understands. The
// switch has the same markup as in the application, where each button
// submits a form; here a click applies the choice directly. Without
// JavaScript the page follows the system setting and the switch stays hidden.
// Only this preference is stored, in localStorage, never anything else.
"use strict";

(function () {
  var KEY = "sw-theme";
  var THEMES = ["system", "light", "dark"];
  var root = document.documentElement;

  function read() {
    try {
      var value = localStorage.getItem(KEY);
      return value === "light" || value === "dark" ? value : "system";
    } catch (e) {
      return "system";
    }
  }

  function apply(theme) {
    if (theme === "system") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", theme);
    }
  }

  function store(theme) {
    try {
      if (theme === "system") {
        localStorage.removeItem(KEY);
      } else {
        localStorage.setItem(KEY, theme);
      }
    } catch (e) {
      // Storage may be blocked; the choice then lasts for this page view.
    }
  }

  apply(read());

  document.addEventListener("DOMContentLoaded", function () {
    var control = document.querySelector(".theme-switch");
    if (!control) {
      return;
    }
    var buttons = control.querySelectorAll(".theme-option");

    function mark(theme) {
      buttons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.value === theme));
      });
    }

    mark(read());
    control.hidden = false;

    control.addEventListener("click", function (event) {
      var button = event.target.closest(".theme-option");
      if (!button || THEMES.indexOf(button.value) < 0) {
        return;
      }
      apply(button.value);
      store(button.value);
      mark(button.value);
    });
  });
})();
