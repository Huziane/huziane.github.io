# huhufaitdesrecherches — github.io

Version GitHub Pages de mon blog ([version Blogspot](https://huhufaisdesrecherches.blogspot.com/)).
Blog de recherche en cybersécurité, HTML/CSS pur, en anglais.
En ligne sur : https://huziane.github.io

## Structure

```
.
├── index.html                      # Accueil = LISTE d'articles (générée depuis posts.json)
├── about.html                      # Profil « View my complete profile »
├── 404.html                        # Page d'erreur
├── posts.json                      # Manifeste des articles (source de la liste + archive)
├── posts/
│   └── browser-extensions.html     # Une page HTML par article (permalien)
├── templates/
│   └── post-template.html          # Gabarit à copier pour un nouvel article
├── css/style.css                   # Thème (réplique Blogger bleu clair, 2 colonnes)
├── js/main.js                      # Petits utilitaires (année du footer)
├── js/blog.js                      # Génère la liste d'accueil + le Blog Archive
├── assets/                         # favicon, photo de profil, images
└── .nojekyll                       # Désactive le build Jekyll de GitHub Pages
```

## Ajouter un article (2 gestes)
La page d'accueil et le Blog Archive sont générés automatiquement depuis `posts.json`.
Il suffit donc de :

1. **Créer la page de l'article** : copie `templates/post-template.html` vers
   `posts/<slug>.html` (slug = titre en minuscules-avec-tirets, ex. `nx-console-incident.html`),
   puis remplace les `{{…}}` et écris le corps dans `<div class="prose">`.
2. **Ajouter une entrée en TÊTE** du tableau `posts` de `posts.json` :

```json
{
  "slug": "nx-console-incident",
  "title": "Titre de l'article",
  "url": "/posts/nx-console-incident.html",
  "date": "2026-12-15",
  "dateDisplay": "Monday, December 15, 2026",
  "category": "Security",
  "tags": ["security", "vscode"],
  "excerpt": "Deux ou trois phrases d'accroche affichées sur l'accueil."
}
```

C'est tout : l'accueil liste le nouvel article (le plus récent en haut) et le Blog
Archive se met à jour par mois. Images de l'article : range-les dans `assets/`.

## Prévisualiser en local
```bash
cd ~/huziane.github.io
python3 -m http.server 8000   # puis http://localhost:8000
```

## Publier
```bash
git add .
git commit -m "message"
git push
```
Puis active GitHub Pages : **Settings → Pages → Deploy from a branch → `main` / root**.
