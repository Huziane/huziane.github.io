/* ---------------------------------------------------------
   main.js — bascule de langue (FR/EN) + petits utilitaires
   --------------------------------------------------------- */
(function () {
  "use strict";

  var STORAGE_KEY = "site-lang";
  var html = document.documentElement;

  // Langue initiale : stockée, sinon langue du navigateur, sinon FR.
  function initialLang() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "fr" || saved === "en") return saved;
    var nav = (navigator.language || "fr").slice(0, 2).toLowerCase();
    return nav === "en" ? "en" : "fr";
  }

  function setLang(lang) {
    html.setAttribute("data-lang", lang);
    html.setAttribute("lang", lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      // Le bouton affiche la langue vers laquelle on bascule.
      btn.textContent = lang === "fr" ? "EN" : "FR";
      btn.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
    });
  }

  // Applique la langue au plus tôt (déjà fait dans le <head> pour éviter le flash,
  // mais on resynchronise ici au cas où).
  setLang(html.getAttribute("data-lang") || initialLang());

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lang-toggle]");
    if (!btn) return;
    e.preventDefault();
    var current = html.getAttribute("data-lang") || "fr";
    setLang(current === "fr" ? "en" : "fr");
  });

  // Année courante dans le footer.
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
