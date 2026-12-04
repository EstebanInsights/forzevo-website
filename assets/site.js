// Remembers the language the visitor picks with the "Français" / "English" switch, so the
// home page doesn't send them back to the other language. Works without it if storage is blocked.
document.addEventListener("click", function (event) {
  var link = event.target.closest && event.target.closest("[data-lang]");
  if (!link) return;
  try { localStorage.setItem("lang", link.getAttribute("data-lang")); } catch (e) {}
});
