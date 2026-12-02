# Promptolog · site vitrine

Site marketing de [Promptolog](https://github.com/MariusMez/promptolog), en quinze langues. Next.js 16 en export statique (`output: "export"`) : le build produit un dossier `out/` de fichiers HTML, CSS et JS.

En ligne sur https://promptolog.app (GitHub Pages, domaine acheté chez Gandi).

## Commandes

```sh
npm install
npm run dev      # http://localhost:3000, rechargement à chaud
npm run build    # génère le site statique dans out/
npm run lint     # vérification TypeScript
```

## Publication

Chaque push sur `main` construit le site et le publie sur GitHub Pages (`.github/workflows/deploy.yml`, source « GitHub Actions » dans les réglages Pages du dépôt). Le domaine `promptolog.app` est réglé dans Settings > Pages du dépôt (avec « Enforce HTTPS ») ; `public/CNAME` le rappelle. Le site est servi à la racine du domaine.

Sans domaine à soi, GitHub Pages sert le site sous le sous-chemin `/promptolog-website` : il faut alors donner `NEXT_PUBLIC_BASE_PATH=/promptolog-website` au build dans le workflow, et remettre `https://mariusmez.github.io` dans `url` de `lib/site.ts`. Tous les liens internes et les images passent par `base` de `lib/site.ts`. Pour essayer ce build en local :

```sh
NEXT_PUBLIC_BASE_PATH=/promptolog-website npm run build
mkdir -p /tmp/pages && ln -sfn "$PWD/out" /tmp/pages/promptolog-website
cd /tmp/pages && python3 -m http.server 4321   # http://localhost:4321/promptolog-website/
```


## À régler

Tout est dans `lib/site.ts` :

- `downloads.mac`, `downloads.windows`, `downloads.linux` : les installateurs de la dernière release GitHub. Les boutons « Télécharger pour … » du haut et du bas proposent celui du système du visiteur (`components/DownloadCta.tsx`), et nomment les deux autres juste en dessous ; la page statique est rendue pour macOS, qui reste le choix sur un téléphone ou un système inconnu ;
- `url` : l'adresse publique du site sans le sous-chemin, utilisée pour les métadonnées Open Graph et `hreflang` ;
- `version` : la dernière version de l'app, comme son tag GitHub sans le « v » (`0.1.0`). Le numéro affiché dans le hero et dans l'appel final (`0.1`) en vient, ainsi que le lien vers la page de la release. Dans les textes, la balise `<release>` marque ce qui devient le lien.

## Langues

Chaque langue a sa page : `/fr/`, `/en/`, `/es/`, `/de/`, `/it/`, `/pt/`, `/nl/`, `/pl/`, `/tr/`, `/ru/`, `/ar/`, `/hi/`, `/zh/` (chinois simplifié), `/ja/`, `/ko/`, avec un sélecteur dans la barre du haut et des liens `hreflang` entre elles. La racine `/` envoie le visiteur vers la langue de son navigateur, l'anglais si elle n'est pas proposée, le français si JavaScript est désactivé.

Les textes sont dans `lib/i18n/` : `fr.ts` fait référence et définit le type `Dict`, les autres fichiers doivent avoir exactement la même forme (TypeScript le vérifie au build). Les chaînes peuvent contenir les balises `<em>`, `<b>`, `<kbd>`, `<mark>`, `<code>` et `<u>`, rendues par `lib/rich.tsx`. Pour ajouter une langue : copier `en.ts`, traduire, puis l'ajouter à `LOCALES`, `LOCALE_NAMES` et `DICTS` dans `lib/i18n/index.ts` (et à `HTML_LANG` si son code `lang` diffère, à `RTL` si elle s'écrit de droite à gauche).

L'arabe est mis en page de droite à gauche : le CSS utilise des propriétés logiques (`margin-inline-start`…), et les éléments qui doivent rester de gauche à droite (la réplique de l'app, le défilé des noms d'IA, la carte d'embarquement, l'arborescence) portent `dir="ltr"`. Instrument Serif ne dessine que l'alphabet latin : pour le japonais, le chinois, le coréen, le russe, l'hindi et l'arabe, les mots mis en avant gardent la police du titre. Les traductions autres que le français et l'anglais n'ont pas été relues par des locuteurs natifs.

## Organisation

```
app/
  [lang]/layout.tsx  métadonnées par langue, polices (embarquées via @fontsource, aucun appel à Google Fonts)
  [lang]/page.tsx    l'ordre des sections
  (root)/            la page /, qui redirige vers la bonne langue
  globals.css      tout le style, construit sur les variables en tête de fichier
  icon.png         l'icône de l'app
components/
  AppWindow.tsx    réplique animée de la fenêtre de l'app dans le hero (un prompt s'écrit, puis est copié)
  Hero, Marquee, Problem, Steps, Features, Tour, Offline, Closing (raccourcis, FAQ, téléchargement, pied de page)
  Reveal.tsx       apparition au défilement (désactivée si le système demande moins d'animations)
lib/site.ts        réglages : liens, version, adresse
lib/i18n/          les textes, un fichier par langue
public/screens/    vraies captures de l'app (aperçu navigateur `npm run dev` de l'app, bibliothèque de démonstration)
```

Les couleurs reprennent celles de l'app (violet « encre de duplicateur » `#ab9dff` / `#5a3fc8`, fond bleu nuit), avec les polices Atkinson Hyperlegible Next et Mono de l'app et Instrument Serif pour les mots mis en avant.

## Référencement (SEO et moteurs LLM)

- Titre et description par langue : `meta` de chaque fichier de `lib/i18n/` (environ 60 et 155 caractères au plus).
- `hreflang` et `canonical` sur chaque page, `x-default` sur `/` (le choix de la langue) : `app/[lang]/layout.tsx`.
- `sitemap.xml` (`app/sitemap.ts`) : les 15 pages, chacune avec ses variantes de langue et son image.
- `robots.txt` (`app/robots.ts`) : tout est ouvert, y compris aux robots des IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…), nommés un par un.
- `llms.txt` (`app/llms.txt/route.ts`, voir llmstxt.org) : l'app résumée en Markdown pour les assistants IA, construite depuis les textes anglais.
- Données structurées JSON-LD dans chaque page (`lib/seo.ts`) : `WebSite`, `SoftwareApplication` (gratuit, GPL v3, macOS/Windows/Linux, liens de téléchargement) et `FAQPage`.
- Images de partage (Open Graph, Twitter) : `public/og/<langue>.jpg`, 1200 × 630, avec le titre du hero de chaque langue. Après un changement de titre : `npm run build && npm run og`, puis commiter les images.

## Mettre à jour les captures

Les images de `public/screens/` viennent de l'aperçu navigateur de l'app (`npm run dev` dans le dépôt `promptolog`), en 1280 × 800 à densité 2, converties en WebP. L'interface de l'app est en anglais, c'est pourquoi la réplique du hero l'est aussi.
