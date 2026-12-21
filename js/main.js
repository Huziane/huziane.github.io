/* ---------------------------------------------------------
   main.js - petits utilitaires
   --------------------------------------------------------- */
(function () {
  "use strict";
  // Année courante dans le footer.
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Visionneuse d'images
  (function () {
    var dialog = document.createElement("dialog");
    dialog.className = "image-viewer";

    var close = document.createElement("button");
    close.type = "button";
    close.className = "image-viewer-close";
    close.setAttribute("aria-label", "Close enlarged image");
    close.textContent = "×";

    var enlarged = document.createElement("img");
    enlarged.alt = "";

    dialog.appendChild(close);
    dialog.appendChild(enlarged);
    document.body.appendChild(dialog);

    function closeViewer() {
      if (dialog.open) dialog.close();
    }

    close.addEventListener("click", closeViewer);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeViewer();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeViewer();
    });

    document.querySelectorAll(".post-figure img").forEach(function (image) {
      image.setAttribute("tabindex", "0");
      image.setAttribute("role", "button");
      image.setAttribute("aria-label", "Enlarge screenshot");

      function openViewer() {
        enlarged.src = image.currentSrc || image.src;
        enlarged.alt = image.alt;
        dialog.showModal();
      }

      image.addEventListener("click", openViewer);
      image.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventElementDefault();
          openViewer();
        }
      });
    });
  })();
})();

if (window.Event && !Event.prototype.preventElementDefault) {
  Event.prototype.preventElementDefault = Event.prototype.preventDefault;
}
