# Promptolog · site vitrine

Site marketing de [Promptolog](https://github.com/MariusMez/promptolog), en français. Next.js 16 en export statique (`output: "export"`) : le build produit un dossier `out/` de fichiers HTML, CSS et JS à déposer sur n'importe quel hébergement statique (GitHub Pages, Netlify, Cloudflare Pages, un simple serveur).

## Commandes

```sh
npm install
npm run dev      # http://localhost:3000, rechargement à chaud
npm run build    # génère le site statique dans out/
npm run lint     # vérification TypeScript
```

## À régler avant la mise en ligne

Tout est dans `lib/site.ts` :

- `downloads.mac`, `downloads.windows`, `downloads.linux` : les liens de téléchargement (pour l'instant ils pointent vers la section `#telecharger` de la page) ;
- `url` : l'adresse du site, utilisée pour les métadonnées Open Graph (`https://promptolog.app` est un exemple) ;
- `version` : le numéro affiché dans le hero et dans l'appel final.

## Organisation

```
app/
  layout.tsx       métadonnées, polices (embarquées via @fontsource, aucun appel à Google Fonts)
  page.tsx         l'ordre des sections
  globals.css      tout le style, construit sur les variables en tête de fichier
  icon.png         l'icône de l'app
components/
  AppWindow.tsx    réplique animée de la fenêtre de l'app dans le hero (un prompt s'écrit, puis est copié)
  Hero, Marquee, Problem, Steps, Features, Tour, Offline, Closing (raccourcis, FAQ, téléchargement, pied de page)
  Reveal.tsx       apparition au défilement (désactivée si le système demande moins d'animations)
lib/site.ts        réglages : liens, version, adresse
public/screens/    vraies captures de l'app (aperçu navigateur `npm run dev` de l'app, bibliothèque de démonstration)
```

Les couleurs reprennent celles de l'app (violet « encre de duplicateur » `#ab9dff` / `#5a3fc8`, fond bleu nuit), avec les polices Atkinson Hyperlegible Next et Mono de l'app et Instrument Serif pour les mots mis en avant.

## Mettre à jour les captures

Les images de `public/screens/` viennent de l'aperçu navigateur de l'app (`npm run dev` dans le dépôt `promptolog`), en 1280 × 800 à densité 2, converties en WebP. L'interface de l'app est en anglais, c'est pourquoi la réplique du hero l'est aussi.
