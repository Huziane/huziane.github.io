/* ---------------------------------------------------------
   blog.js — génère la liste d'articles (accueil) et le
   Blog Archive (barre latérale) à partir de /posts.json.
   Publier un article : créer sa page HTML + ajouter une
   entrée dans posts.json. Rien d'autre à modifier.
   --------------------------------------------------------- */
(function () {
  "use strict";

  var MONTHS = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  var listEl = document.getElementById("post-list");
  var archiveEl = document.getElementById("blog-archive");
  if (!listEl && !archiveEl) return;

  fetch("/posts.json", { cache: "no-cache" })
    .then(function (r) {
      if (!r.ok) throw new Error("posts.json " + r.status);
      return r.json();
    })
    .then(function (data) {
      var posts = (data.posts || []).slice();
      // Plus récent en premier (tri par date ISO décroissante).
      posts.sort(function (a, b) {
        return (a.date < b.date) ? 1 : (a.date > b.date ? -1 : 0);
      });
      if (listEl) renderList(listEl, posts);
      if (archiveEl) renderArchive(archiveEl, posts);
    })
    .catch(function (e) {
      console.error(e);
      if (listEl) listEl.innerHTML = '<p class="prose">Could not load the post list.</p>';
    });

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function renderList(el, posts) {
    if (!posts.length) { el.innerHTML = '<p class="prose">No posts yet.</p>'; return; }
    el.innerHTML = posts.map(function (p) {
      var tags = (p.tags || []).map(function (t) {
        return '<span class="tag">' + esc(t) + '</span>';
      }).join(" ");
      return '<article class="post post-summary">'
        + '<p class="post-date">' + esc(p.dateDisplay || p.date) + '</p>'
        + '<h2 class="post-title"><a href="' + esc(p.url) + '">' + esc(p.title) + '</a></h2>'
        + (p.category ? '<p class="post-byline">By <strong>Huziane Tonawa</strong> · <em>' + esc(p.category) + '</em></p>' : '')
        + '<div class="prose"><p>' + esc(p.excerpt || "") + '</p></div>'
        + '<p><a class="read-more" href="' + esc(p.url) + '">Read more →</a></p>'
        + (tags ? '<p class="post-tags">' + tags + '</p>' : '')
        + '</article>';
    }).join("");
  }

  function renderArchive(el, posts) {
    var groups = {}, order = [];
    posts.forEach(function (p) {
      var key = (p.date || "").slice(0, 7); // YYYY-MM
      if (!groups[key]) { groups[key] = []; order.push(key); }
      groups[key].push(p);
    });
    el.innerHTML = order.map(function (key) {
      var parts = key.split("-");
      var label = (MONTHS[parseInt(parts[1], 10) - 1] || "") + " " + parts[0];
      var items = groups[key].map(function (p) {
        return '<li><a href="' + esc(p.url) + '">' + esc(p.title) + '</a></li>';
      }).join("");
      return '<li class="archive-group"><span class="archive-month">' + esc(label)
        + '</span> (' + groups[key].length + ')'
        + '<ul class="archive-posts">' + items + '</ul></li>';
    }).join("");
  }
})();
