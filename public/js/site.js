(function () {
  document.querySelectorAll("form.newsletter").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      if (!form.getAttribute("action")) event.preventDefault();
    });
  });

  document.querySelectorAll("[data-intake]").forEach(function (form) {
    var status = form.querySelector("[data-intake-status]");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (status) {
        status.hidden = true;
        status.removeAttribute("data-state");
      }
      fetch("/api/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      })
        .then(function (response) {
          return response.json().then(function (body) {
            return { ok: response.ok, body: body };
          });
        })
        .then(function (result) {
          var message =
            (result.body && result.body.message) ||
            "We could not send that. Email the newsroom.";
          if (status) {
            status.hidden = false;
            status.textContent = message;
            status.setAttribute("data-state", result.body && result.body.ok ? "success" : "error");
          }
          if (result.body && result.body.ok) {
            form.reset();
            if (window.turnstile && typeof window.turnstile.reset === "function") {
              window.turnstile.reset();
            }
          }
        })
        .catch(function () {
          if (!status) return;
          status.hidden = false;
          status.textContent = "We could not send that. Email the newsroom.";
          status.setAttribute("data-state", "error");
        });
    });
  });

  var root = document.querySelector("[data-filter-root]");
  if (!root) return;
  var buttons = root.querySelectorAll("[data-filter]");
  var cards = root.querySelectorAll("[data-tag]");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var tag = button.getAttribute("data-filter");
      buttons.forEach(function (item) {
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });
      cards.forEach(function (card) {
        var tags = (card.getAttribute("data-tag") || "").split(/\s+/);
        var show = tag === "all" || tags.indexOf(tag) !== -1;
        card.hidden = !show;
      });
    });
  });
})();
