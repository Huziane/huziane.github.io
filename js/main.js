/* ---------------------------------------------------------
   main.js - petits utilitaires
   --------------------------------------------------------- */
(function () {
  "use strict";
  // Année courante dans le footer.
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
