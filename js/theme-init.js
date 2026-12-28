/* ==========================================================================
   Applied synchronously in <head>, before first paint:
   - marks that JavaScript is available (so scroll-reveal can start hidden)
   - applies the saved / system color theme without a flash
   ========================================================================== */

document.documentElement.classList.add("js");

(function () {
  var theme = null;
  try {
    var saved = window.localStorage.getItem("sirojul-portfolio-theme");
    if (saved === "dark" || saved === "light") theme = saved;
  } catch (error) {
    /* Storage can be blocked — fall back to the system preference. */
  }
  if (!theme) {
    var prefersDark = false;
    try {
      prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch (error) {
      prefersDark = false;
    }
    theme = prefersDark ? "dark" : "light";
  }
  if (theme === "dark") document.documentElement.classList.add("dark");
  document.documentElement.dataset.theme = theme;
})();
