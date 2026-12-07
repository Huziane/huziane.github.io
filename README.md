# huhufaitdesrecherches — github.io

Version GitHub Pages de mon blog ([version Blogspot](https://huhufaisdesrecherches.blogspot.com/)).
Blog de recherche en cybersécurité, HTML/CSS pur, bilingue FR/EN.
En ligne sur : https://huziane.github.io

## Structure

```
.
├── index.html                      # Accueil = dernier article en entier (comme Blogger)
├── about.html                      # Profil « View my complete profile »
├── 404.html                        # Page d'erreur
├── posts/
│   └── browser-extensions.html     # Permalien de l'article
├── css/style.css                   # Thème (réplique Blogger bleu clair, 2 colonnes)
├── js/main.js                      # Bascule de langue FR/EN
├── assets/favicon.svg
└── .nojekyll                       # Désactive le build Jekyll de GitHub Pages
```

## Bilingue
Chaque texte d'interface existe en deux versions :
- `<span data-lang-fr>…</span>` → affiché en français
- `<span data-lang-en>…</span>` → affiché en anglais

Le bouton `FR`/`EN` (en haut à droite) bascule tout le site. La langue est mémorisée.
L'article « Browser Extensions » est pour l'instant en anglais uniquement (comme sur Blogspot) ;
la traduction française peut être ajoutée.

## Ajouter un article
1. Copie `posts/browser-extensions.html` vers `posts/mon-article.html`.
2. Modifie le `<title>`, la date, le titre et le contenu de l'article.
3. Sur `index.html`, remplace (ou ajoute) l'article affiché, et ajoute une ligne
   dans la barre latérale « Blog Archive ».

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
