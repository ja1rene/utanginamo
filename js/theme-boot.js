/* Sets the theme before first paint. IndexedDB is async, so settings.js mirrors the choice to localStorage. */
(function () {
  var t = "system";
  try { t = localStorage.getItem("utang:theme") || "system"; } catch (e) {}
  if (t !== "light" && t !== "dark") t = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", t);
})();
