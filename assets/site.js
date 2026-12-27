// The site works without this file. It remembers the chosen language, closes the phone menu and fades sections in.
document.addEventListener("click", function (event) {
  var target = event.target.closest ? event.target : null;
  var link = target && target.closest("[data-lang]");
  if (link) { try { localStorage.setItem("lang", link.getAttribute("data-lang")); } catch (e) {} }
  var menu = document.querySelector(".menu[open]");
  if (menu && target && (!menu.contains(target) || target.closest("a"))) menu.removeAttribute("open");
});
document.addEventListener("keydown", function (event) {
  var menu = document.querySelector(".menu[open]");
  if (event.key === "Escape" && menu) { menu.removeAttribute("open"); menu.querySelector("summary").focus(); }
});
(function () {
  // The bar is see-through at the top of the page and gets its white glass once the page moves.
  var bar = document.querySelector(".top");
  function mark() { bar.classList.toggle("scrolled", window.scrollY > 12); }
  addEventListener("scroll", mark, { passive: true });
  mark();
})();
(function () {
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add("in"); watcher.unobserve(entry.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  items.forEach(function (el) { watcher.observe(el); });
})();
