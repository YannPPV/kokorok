# kokorok

Encyclopédie des objets de *The Legend of Zelda : Breath of the Wild* (BOTW) et *Tears of the Kingdom* (TOTK). Projet individuel du module Responsive Web Design.

- **URL en ligne** : https://kokorok.vercel.app/
- **Dépôt** : https://github.com/YannPPV/kokorok

## 1. Fiche de cadrage

| Élément | Contenu |
|---|---|
| Nom | kokorok |
| Objectif | Consulter et rechercher les objets des deux jeux : description, lieux, effets, drops. À terme, partager des créations (annoncé « à venir » sur le site). |
| Public | Les joueurs de *Zelda* qui jouent à BOTW et TOTK |
| API | [Hyrule Compendium](https://api.hyrule-compendium.com) v3, publique, sans clé |
| Endpoints | `GET /v3/compendium/all?game=botw` ou `game=totk` (liste complète d'un jeu) ; `GET /v3/compendium/category/{catégorie}?game=botw` ou `game=totk` (liste d'une catégorie) ; `GET /v3/compendium/entry/{nom}/image` (image d'un objet, chargée par le navigateur) ; `GET /v3/regions/all` (régions de BOTW) |
| Parcours principal | Accueil → Encyclopédie → choix du jeu et de la catégorie, filtre par nom → fiche détaillée d'un objet. Aussi : Régions → choix d'une région → carte (agrandissable et zoomable), sanctuaires et villages |

> Les modalités du devoir sont résumées dans `docs/EVALUATION.md`.

## 2. Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript**.
- **Tailwind CSS 4** via `@tailwindcss/turbopack`, seul framework CSS : il gère tout ce qui change avec la largeur d'écran. Des fichiers CSS dans `styles/` gardent ce qui ne change pas (couleurs, lueurs, dégradés, animations).
- `fetch()` natif côté serveur, avec le cache de Next (`'use cache'`).
- Effets visuels (apparitions, onde au clic) en CSS et deux petits composants, sans bibliothèque ; désactivés si les animations sont réduites.
- Hébergement : Vercel.

**Pourquoi Tailwind plutôt que Bootstrap ?**

- kokorok a un design sur mesure (lueurs, dégradés, animations). Bootstrap impose ses propres composants, que j'aurais dû écraser ; Tailwind n'impose aucun rendu.
- Le responsive s'écrit directement dans le JSX (par exemple `grid-cols-1 md:grid-cols-3`) : les seuils sont visibles à l'endroit où ils s'appliquent, donc faciles à justifier.
- Il s'intègre bien à Next.js et à React, sans JavaScript en plus.
- Je l'ai importé sans son reset (seulement `theme.css` et `utilities.css`, dans `styles/global.css`) : il ne gère que le responsive, et mes fichiers CSS gardent l'apparence du site.

## 3. Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de production
npm run start    # sert la version compilée
npm run lint
```

Les données sont lues directement depuis l'API, mises en cache un jour. Aucune clé d'API n'est nécessaire : il n'y a donc pas de fichier `.env`.

## 4. Architecture

```
app/
  page.tsx                          accueil
  about/page.tsx                    à propos (fonctionnalités, FAQ, roadmap)
  encyclopedia/page.tsx             liste (jeu et catégorie lus dans l'adresse)
  encyclopedia/error.tsx            message d'erreur si l'API est indisponible
  encyclopedia/[game]/[slug]/       fiche détaillée (page.tsx + loading.tsx)
  botw-regions/                     régions de BOTW (page.tsx + error.tsx)
  mentions-legales/page.tsx         mentions légales
  not-found.tsx                     page 404
components/                         Navbar, Footer, ItemCard, EncyclopediaList (recherche, pagination),
                                    gameSelection, buttonCategory, detailArray, detailProperties,
                                    itemDetailDLC, RegionExplorer (choix d'une région), CardList (sanctuaires et villages), RegionMap (carte agrandissable), ZoomableImage (zoom et déplacement), ripple (onde au clic), reveal (apparition au défilement)
lib/
  api.ts                            appels à l'API (avec cache) et ajout de `game` et `slug`
  slug.ts                           génération des slugs
  search.ts                         filtre par nom, partagé par le serveur et la liste
styles/                             un fichier CSS par composant ou page
types/                              types des objets de l'API et props
```

### Flux de données

1. `lib/api.ts` appelle l'API côté serveur (`all` ou `category`), ajoute `game` et `slug` à chaque objet et met le résultat en cache.
2. La page de l'encyclopédie lit le jeu et la catégorie dans l'adresse, puis `EncyclopediaList` (composant client) gère la recherche par nom et la pagination.
3. La fiche est pré-générée au build (`generateStaticParams`) à partir de la liste en cache.
4. Les images des objets sont servies directement par l'API.

Les raisons de ces choix sont dans `docs/CHOIX_TECHNIQUES.md`.

### Types

`types/items.ts` décrit les catégories renvoyées par l'API (`Material`, `Monster`, `Treasure`, `Equipment`, `Creature`) et l'objet enrichi `Item` (avec `game` et `slug`). `types/regions.ts` décrit les régions et leurs sanctuaires.

## 5. Points de rupture

La mise en page change à deux seuils Tailwind : `md` (768 px) et `xl` (1280 px). Tout ce qui dépend de la largeur est écrit en classes Tailwind.

| Largeur | Grille de l'encyclopédie | Liste des régions | Pourquoi |
|---|---|---|---|
| Moins de 768 px | 2 colonnes | 2 par ligne | Sur téléphone, 3 objets par ligne donneraient des images et des descriptions trop petites. |
| 768 à 1279 px | 3 colonnes | 3 par ligne | La tablette offre plus de place : une colonne de plus reste lisible. |
| 1280 px et plus | 4 colonnes | à gauche des informations | 1024 px correspond encore à des tablettes : la mise en page d'ordinateur commence à 1280 px. |

## 6. Captures d'écran

Captures du site en ligne, relevées le 19 décembre 2026. Mobile : téléphone (375 px de large). Tablette : 768 px. Desktop : environ 1 900 px. La page affichée est l'encyclopédie, dont la grille passe de 2 à 3 puis 4 colonnes aux seuils de la section 5.

| Mobile | Tablette | Desktop |
| --- | --- | --- |
| ![Encyclopédie sur mobile](docs/mobile.png) | ![Encyclopédie sur tablette](docs/tablette.png) | ![Encyclopédie sur desktop](docs/desktop.png) |

Les autres pages :

| Page | Mobile | Tablette | Desktop |
| --- | --- | --- | --- |
| Accueil | [capture](docs/captures/accueil-mobile.png) | [capture](docs/captures/accueil-tablette.png) | [capture](docs/captures/accueil-desktop.png) |
| Fiche d'un objet (`/encyclopedia/botw/master-sword`) | [capture](docs/captures/fiche-mobile.png) | [capture](docs/captures/fiche-tablette.png) | [capture](docs/captures/fiche-desktop.png) |
| Régions | [capture](docs/captures/regions-mobile.png) | [capture](docs/captures/regions-tablette.png) | [capture](docs/captures/regions-desktop.png) |
| À propos | [capture](docs/captures/about-mobile.png) | [capture](docs/captures/about-tablette.png) | [capture](docs/captures/about-desktop.png) |
| Mentions légales | [capture](docs/captures/mentions-legales-mobile.png) | [capture](docs/captures/mentions-legales-tablette.png) | [capture](docs/captures/mentions-legales-desktop.png) |

## 7. Audits

### Lighthouse (PageSpeed Insights, site en ligne, relevé le 19 décembre 2026 entre 14h17 et 14h20)

Chaque cellule : performance / accessibilité / bonnes pratiques / SEO.

| Page | Mobile | Bureau |
|---|---|---|
| `/` | 91 / 100 / 100 / 91 | 97 / 100 / 100 / 91 |
| `/encyclopedia` | **79** / 100 / 96 / 91 | 100 / 100 / 96 / 91 |
| `/encyclopedia/botw/horse` (fiche) | 96 / 100 / 100 / 91 | 99 / 100 / 100 / 91 |
| `/botw-regions` | 91 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/about` | 100 / 100 / 100 / 91 | 100 / 100 / 100 / 91 |
| `/mentions-legales` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

Points faibles relevés sur mobile (les autres indicateurs sont verts) :

| Page | Indicateur | Valeur |
|---|---|---|
| `/encyclopedia` | Décalage de mise en page (CLS) | 0,503 |
| `/` et `/botw-regions` | Décalage de mise en page (CLS) | 0,189 |
| `/encyclopedia/botw/horse` | Largest Contentful Paint (LCP) | 2,8 s |
| `/botw-regions` | Largest Contentful Paint (LCP) | 1,9 s |

Mesures faites sur la version en ligne après la fusion des dimensions d'images (`width` et `height`) et du chargement différé des cartes. `/botw-regions` a été mesurée une seconde fois le 20 décembre 2026 à 15h14 (valeurs ci-dessus), après le passage des cartes en WebP.

### EcoIndex

Mesuré sur le site en ligne (ecoindex.fr), le 19 décembre 2026 (`/botw-regions` : seconde mesure le 20 décembre, voir plus bas).

| Page | Note | Score / 100 | Poids | Éléments (DOM) | Requêtes |
|---|---|---|---|---|---|
| `/` | B | 75 | 0,373 Mo | 240 | 56 |
| `/about` | B | 80 | 0,362 Mo | 194 | 44 |
| `/mentions-legales` | A | 81 | 0,361 Mo | 153 | 44 |
| `/encyclopedia/botw/giant-horse` (fiche) | B | 80 | 0,462 Mo | 118 | 49 |
| `/encyclopedia` | C | 68 | 1,679 Mo | 192 | 68 |
| `/botw-regions` | B | 79 | 0,413 Mo | 231 | 42 |

`/encyclopedia` est la page la plus lourde (1,679 Mo, indiqué « trop lourde » par l'outil) : elle affiche une grille d'images. Le nombre de requêtes (42 à 68) est signalé « trop élevé » sur toutes les pages. `/botw-regions` a été mesurée deux fois, avec les cartes en WebP. La première fois, les 15 régions (sanctuaires et villages compris) étaient toutes dans le HTML, une seule affichée : D, 52/100, 986 éléments (« trop complexe »), 0,418 Mo, 44 requêtes. Depuis que seule la région choisie est écrite dans le HTML, la page obtient B, 79/100, 231 éléments, 0,413 Mo, 42 requêtes.

Le suivi SEO est dans `docs/SEO.md`.

## 8. Limites connues

- Les régions n'existent que pour BOTW.
- La liste est rendue à la demande (elle lit l'adresse) ; seules les fiches sont pré-générées.
- `npm run lint` : 0 erreur, 6 avertissements (`<img>` au lieu de `next/image`).

## 9. Démarche

Le journal d'usage de l'IA est dans [`AI_LOG.md`](./AI_LOG.md) : 5 entrées, avec la spécification, le prompt, l'analyse de ce qui a été conservé, corrigé ou rejeté et les vérifications faites. L'entrée 4 (effets visuels) signale que sa spécification a été en grande partie rédigée par l'IA.

### Déroulé du projet

| Période | Étape | Où le lire dans l'historique |
|---|---|---|
| 3 décembre | Projet créé avec le starter officiel (Create Next App). Migration de la première version React vers Next.js (partie encyclopédie), avec des **données locales** : `public/data/botw.json` et `totk.json`, lus par `lib/item.tsx`. Ajout des slugs, du script `script/fetch-items.mts` et des mentions légales. | `5a39e94`, `b3eeb88`, `7317759`, `073a7d9` |
| 11 décembre | **Passage à l'API réelle** (Hyrule Compendium) : `lib/api.ts` avec cache, fiche et liste rendues côté serveur, `error.tsx`. Ce commit contient aussi des changements de documentation. | `79b141a` (choix documentés dans `8811845`) |
| 13 et 14 décembre | Responsive en Tailwind, seuils harmonisés à 768 et 1280 px, polices locales, effets visuels. | `80c354a`, `6656cee`, `6e79562`, `24bd9b9` |
| 14 et 15 décembre | Page des régions de BOTW (3e endpoint), avec cartes agrandissables et zoom. | `c72183a`, `42a53c1`, `16b6afc` |
| 15 décembre | Site en anglais, `overflow-x: hidden` retiré, retour de la fiche vers la même liste, correction du zoom de la barre de recherche sur iPhone, dossier `data/` renommé `lib/`. | `4afb5ed`, `3d760c7`, `b99031e`, `a676163`, `2e85643` |

Le script `script/fetch-items.mts`, les fichiers `public/data/*.json` et `lib/item.tsx` (qui lisait ces JSON) datent de la première étape. Ils ont été supprimés une fois l'API en place ; ils restent lisibles dans l'historique Git.

### Organisation du travail

- Une branche `dev` pour le travail courant, des branches de fonctionnalité (`fact/css`, `feat/regions`) fusionnées par pull request, et `main` pour la mise en ligne : chaque fusion dans `main` redéploie le site sur Vercel.
- Les décisions techniques (contexte, options, choix, conséquences) sont dans [`docs/CHOIX_TECHNIQUES.md`](./docs/CHOIX_TECHNIQUES.md), l'état d'avancement dans `docs/CURRENTS.md`.

## Crédits

Données et images : [Hyrule Compendium API](https://api.hyrule-compendium.com). *The Legend of Zelda* est une marque de Nintendo ; ce projet est un projet scolaire non officiel.
