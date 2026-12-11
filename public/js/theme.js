(function () {
  var root = document.documentElement;
  var button = document.querySelector("[data-theme-toggle]");
  if (!button) return;

  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function explicitTheme() {
    var value = root.getAttribute("data-theme");
    return value === "light" || value === "dark" ? value : null;
  }

  function currentTheme() {
    return explicitTheme() || (media.matches ? "dark" : "light");
  }

  function paint() {
    var mode = currentTheme();
    var next = mode === "dark" ? "light" : "dark";
    button.hidden = false;
    button.textContent = next === "dark" ? "Dark" : "Light";
    button.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    button.setAttribute("aria-label", "Switch to " + next + " theme");
  }

  button.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (err) {
      /* The choice still applies for this visit. */
    }
    paint();
  });

  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", function () {
      if (!explicitTheme()) paint();
    });
  }

  paint();
})();
