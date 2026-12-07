# huhufaitdesrecherches — github.io

Version GitHub Pages de mon blog ([version Blogspot](https://huhufaisdesrecherches.blogspot.com/)).
Blog de recherche en cybersécurité, HTML/CSS pur, en anglais.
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
├── js/main.js                      # Petits utilitaires (année du footer)
├── assets/favicon.svg
└── .nojekyll                       # Désactive le build Jekyll de GitHub Pages
```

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
