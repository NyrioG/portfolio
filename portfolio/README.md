# Portfolio — Nyria Graber Rodriguez

## Structure

```
portfolio/
├── index.html        ← Structure de la page (HTML)
├── css/
│   └── style.css     ← Toutes les couleurs, fonts, layout (CSS)
├── js/
│   └── slider.js     ← Logique du slider (JS)
└── assets/           ← Tes images et vidéos ici
    └── (vide pour l'instant)
```

---

## Modifier le site

### Changer les infos personnelles
→ `index.html` dans la section `<header>`

### Ajouter un projet dans le slider
1. Mets ton image/vidéo dans `assets/`
2. Dans `index.html`, trouve le bon `<div class="slide">`
3. Remplace `<div class="slide-visual">0X</div>` par :
   ```html
   <!-- Pour une image -->
   <img class="slide-img" src="assets/mon-image.jpg" alt="Nom du projet" />

   <!-- Pour une vidéo -->
   <video class="slide-video" autoplay muted loop playsinline>
     <source src="assets/ma-video.mp4" type="video/mp4" />
   </video>
   ```
4. Décommente le CSS correspondant dans `css/style.css`

### Ajouter un slide supplémentaire
1. Copie-colle un bloc `<div class="slide">...</div>` dans `index.html`
2. Ajoute un `<div class="dot" onclick="goTo(X)"></div>` dans `#dots`
   (X = index du nouveau slide, commence à 0)
3. Le JS détecte automatiquement le nombre de slides

### Changer les couleurs
→ `css/style.css`, variables en haut du fichier :
```css
:root {
  --bg:     #000;       /* fond */
  --fg:     #fff;       /* texte principal */
  --green:  #39ff6a;    /* couleur accent */
  --border: #1a1a1a;    /* lignes séparatrices */
}
```

---

## Mettre en ligne (Vercel)

1. Push ce dossier sur GitHub
2. Connecte le repo sur vercel.com
3. Deploy — c'est tout
4. (Optionnel) Ajoute ton domaine `.ch` dans Settings → Domains
