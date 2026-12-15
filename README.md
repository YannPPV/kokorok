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
| Endpoints | `GET /v3/compendium/all?game=botw|totk` (liste complète d'un jeu) ; `GET /v3/compendium/category/{catégorie}?game=botw|totk` (liste d'une catégorie) ; `GET /v3/compendium/entry/{nom}/image` (image d'un objet, chargée par le navigateur) ; `GET /v3/regions/all` (régions de BOTW) |
| Parcours principal | Accueil → Encyclopédie → choix du jeu et de la catégorie, filtre par nom → fiche détaillée d'un objet. Aussi : Régions → choix d'une région → carte (agrandissable et zoomable), sanctuaires et villages |

> Les modalités du devoir sont résumées dans `docs/EVALUATION.md`.

## 2. Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript**.
- **Tailwind CSS 4** via `@tailwindcss/turbopack`, seul framework CSS : il gère tout ce qui change avec la largeur d'écran. Des fichiers CSS dans `styles/` gardent ce qui ne change pas (couleurs, lueurs, dégradés, animations).
- `fetch()` natif côté serveur, avec le cache de Next (`'use cache'`).
- Effets visuels (apparitions, onde au clic) en CSS et deux petits composants, sans bibliothèque ; désactivés si les animations sont réduites.
- Hébergement : Vercel.

_Justification du choix CSS : à compléter._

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
data/
  api.ts                            appels à l'API (avec cache) et ajout de `game` et `slug`
  slug.ts                           génération des slugs
styles/                             un fichier CSS par composant ou page
types/                              types des objets de l'API et props
```

Fichiers gardés mais non utilisés : `data/item.tsx`, `script/fetch-items.mts` et `public/data/*.json` (lecture d'un JSON local, avant la migration vers l'API).

### Flux de données

1. `data/api.ts` appelle l'API côté serveur (`all` ou `category`), ajoute `game` et `slug` à chaque objet et met le résultat en cache.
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

_Mobile, tablette, desktop : à ajouter après les tests._

## 7. Audits

| Outil | Résultat |
|---|---|
| Lighthouse mobile (performance, accessibilité, bonnes pratiques, SEO) | _non relevé_ |
| EcoIndex | _non relevé_ |

Le suivi SEO est dans `docs/SEO.md`.

## 8. Limites connues

- Les régions n'existent que pour BOTW.
- La liste est rendue à la demande (elle lit l'adresse) ; seules les fiches sont pré-générées.
- Une fiche inconnue affiche la page 404 avec le code HTTP 200.
- `npm run lint` : 0 erreur, 6 avertissements (`<img>` au lieu de `next/image`).

## 9. Démarche

Le journal d'usage de l'IA est dans [`AI_LOG.md`](./AI_LOG.md).

## Crédits

Données et images : [Hyrule Compendium API](https://api.hyrule-compendium.com). *The Legend of Zelda* est une marque de Nintendo ; ce projet est un projet scolaire non officiel.
