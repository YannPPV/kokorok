# Korok Swap

Encyclopédie des objets de *The Legend of Zelda : Breath of the Wild* (BOTW) et *Tears of the Kingdom* (TOTK). Projet individuel du module Responsive Web Design.

- **URL en ligne** : _à compléter après le déploiement sur Vercel_
- **Dépôt** : _à compléter_

## 1. Fiche de cadrage

| Élément | Contenu |
|---|---|
| Nom | Korok Swap |
| Objectif | Consulter et rechercher les objets des deux jeux : description, lieux, effets, drops. À terme, partager des créations (annoncé « à venir » sur le site). |
| Public | Joueurs de BOTW et TOTK _(à confirmer / préciser)_ |
| API | [Hyrule Compendium](https://api.hyrule-compendium.com) v3, publique, sans clé |
| Endpoints | `GET /v3/compendium/all?game=botw` et `?game=totk` (liste complète d'un jeu) ; `GET /v3/compendium/entry/{nom}/image` (image d'un objet) |
| Parcours principal | Accueil → Encyclopédie → choix du jeu et de la catégorie, filtre par nom → fiche détaillée d'un objet |

> Les modalités du devoir sont résumées dans `docs/EVALUATION.md`.

## 2. Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript**.
- **Tailwind CSS 4** via `@tailwindcss/turbopack`, complété par des fichiers CSS par composant dans `styles/`.
- `fetch()` natif.
- Hébergement prévu : Vercel.

_Justification du choix CSS : à compléter._

## 3. Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de production
npm run start    # sert la version compilée
npm run lint
```

Pour rafraîchir les données depuis l'API (réécrit `public/data/botw.json` et `public/data/totk.json`) :

```bash
node --experimental-strip-types script/fetch-items.mts
```

Aucune clé d'API n'est nécessaire : il n'y a donc pas de fichier `.env`.

## 4. Architecture

```
app/
  page.tsx                          accueil
  about/page.tsx                    à propos (fonctionnalités, FAQ, roadmap)
  encyclopedia/page.tsx             liste, filtres, pagination
  encyclopedia/[game]/[slug]/       fiche détaillée (page.tsx + loading.tsx)
  mentions-legales/page.tsx         mentions légales
  not-found.tsx                     page 404
components/                         Navbar, Footer, ItemCard, gameSelection, buttonCategory,
                                    detailArray, detailProperties, itemDetailDLC
data/
  item.tsx                          chargement du JSON d'un jeu
  slug.ts                           génération des slugs
script/fetch-items.mts              récupération des données depuis l'API
styles/                             un fichier CSS par composant ou page
types/                              types des objets de l'API et props
public/data/                        botw.json, totk.json
```

### Flux de données

1. `script/fetch-items.mts` appelle l'API pour chaque jeu, ajoute `game` et `slug` à chaque objet, puis écrit un JSON statique dans `public/data/`.
2. Les pages de l'encyclopédie chargent ce JSON dans le navigateur (`data/item.tsx`) puis filtrent, trient et paginent côté client.
3. Les images des objets sont servies directement par l'API.

### Types

`types/items.ts` décrit les catégories renvoyées par l'API (`Material`, `Monster`, `Treasure`, `Equipment`, `Creature`) et l'objet enrichi `Item` (avec `game` et `slug`).

## 5. Points de rupture

Les media queries présentes dans `styles/` utilisent ces seuils (`max-width`) : 420, 480, 540, 700, 760, 860, 900, 1000 et 1100 px.

_Justification de chaque seuil, fondée sur le contenu : à compléter._

## 6. Captures d'écran

_Mobile, tablette, desktop : à ajouter après les tests._

## 7. Audits

| Outil | Résultat |
|---|---|
| Lighthouse mobile (performance, accessibilité, bonnes pratiques, SEO) | _non relevé_ |
| EcoIndex | _non relevé_ |

Le suivi SEO est dans `docs/SEO.md`.

## 8. Limites connues

- Un seul endpoint de l'API est appelé (`/compendium/all`), par le script et non par l'application.
- Les pages de l'encyclopédie sont des composants clients qui chargent le JSON dans le navigateur.
- Pas encore de `error.tsx`.
- `npm run lint` signale 1 erreur (`setState` dans un `useEffect`, `app/encyclopedia/page.tsx`) et 3 avertissements (`<img>` au lieu de `next/image`).

## 9. Démarche

Le journal d'usage de l'IA est dans [`AI_LOG.md`](./AI_LOG.md).

## Crédits

Données et images : [Hyrule Compendium API](https://api.hyrule-compendium.com). *The Legend of Zelda* est une marque de Nintendo ; ce projet est un projet scolaire non officiel.
