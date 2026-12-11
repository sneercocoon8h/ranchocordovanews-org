(function () {
  document.querySelectorAll(".newsletter").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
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
        var raw = card.getAttribute("data-tag") || "";
        var tags = raw.split(/\s+/).filter(Boolean);
        var show = tag === "all" || tags.indexOf(tag) !== -1;
        card.hidden = !show;
      });
    });
  });
})();
