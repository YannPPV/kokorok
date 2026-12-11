# SEO — état actuel

Dernière mise à jour : 2026-12-11

Ce fichier suit l'état du référencement de kokorok. Il est basé sur une lecture du code, pas sur un audit du site en ligne (le site n'est pas encore déployé). À mettre à jour dès qu'un point change.

Légende : ✅ fait · ⚠️ partiel ou à corriger · ❌ manquant

## Résumé

| Domaine | État | Remarque |
|---|---|---|
| Titre et description par page | ⚠️ | Seules les mentions légales ont une description. Les autres pages n'ont que le titre global. |
| Balise `lang` | ⚠️ | `lang="fr"` mais le contenu est surtout en anglais. |
| Structure des titres (h1/h2) | ⚠️ | Un seul `h1` par page. Mais `components/ItemCard.tsx` met un `<h3>` sous le `<h1>` de l'encyclopédie, sans `<h2>` entre les deux (niveau sauté). Décision de Yann (2026-12-11) : passer en `<h2>`, à faire avec le plan API. |
| Images (`alt`) | ✅ | Fiches et cartes : `alt` = nom de l'objet. Image 404 : `alt=""` (décorative). |
| Rendu serveur des pages | ⚠️ | La liste et les fiches de l'encyclopédie sont en `'use client'`. Plan validé le 2026-12-11 (pas encore codé) : liste et fiches en composants serveur avec les données de l'API Hyrule Compendium en cache (`docs/CHOIX_TECHNIQUES.md`). |
| `robots.txt` / sitemap | ❌ | Aucun fichier. |
| Open Graph / réseaux sociaux | ❌ | Aucune balise. |
| Favicon / icônes | ❌ | Aucun fichier d'icône dans `app/`. |
| Données structurées (JSON-LD) | ❌ | Aucune. |
| URLs | ✅ | Slugs lisibles : `/encyclopedia/[game]/[slug]`. |
| Page 404 | ✅ | `app/not-found.tsx` existe. |

## Détail par point

### Titres et descriptions
- `app/layout.tsx` définit seulement `title: 'kokorok'`, sans description ni modèle de titre.
- `app/mentions-legales/page.tsx` a un `title` et une `description`. C'est le seul exemple correct.
- Manque : `metadata` pour `/`, `/about`, `/encyclopedia`.
- Manque : `generateMetadata` pour les fiches (titre = nom de l'objet, description = description de l'objet). Impossible tant que la fiche est un composant client.

### Langue
- `<html lang="fr">` dans `app/layout.tsx`, mais les pages d'accueil, « à propos » et l'encyclopédie sont rédigées en anglais. Les mentions légales et la page 404 sont en français.
- À décider : passer le site en anglais (`lang="en"`) ou traduire le contenu. Pour un devoir noté en France, le français peut être attendu.

### Rendu côté serveur (le plus gros chantier)
- `app/encyclopedia/page.tsx` et `app/encyclopedia/[game]/[slug]/page.tsx` sont en `'use client'` : le contenu est chargé dans le navigateur après coup. Les moteurs de recherche voient surtout « Loading… ».
- Piste retenue (2026-12-11) : rendre la fiche côté serveur avec `generateStaticParams` (une page statique par objet des deux jeux), les données venant de l'API Hyrule Compendium avec `'use cache'` + `cacheLife('days')` (et non plus du JSON dans `public/data/`). La liste lit le jeu et la catégorie dans l'adresse (`?game=botw&category=creatures`). Rien n'est encore codé.

### Indexation
- Pas de `app/robots.ts` ni de `app/sitemap.ts`. À créer, avec les URLs de toutes les fiches une fois `generateStaticParams` en place.
- Pas d'URL canonique définie (`metadataBase` absent dans `app/layout.tsx`). Nécessaire une fois le domaine connu.

### Réseaux sociaux
- Pas de balises Open Graph ni Twitter. Ajouter `openGraph` dans `metadata` (titre, description, image) pour un bel aperçu au partage.

### Performance (influence le SEO)
- Les images des objets sont des `<img>` simples venant de l'API externe : pas d'optimisation, pas de `width`/`height`. Risque de décalage de mise en page. Piste : `next/image`. En réserve (Yann décidera) : les images font 280 × 280 px en PNG (8 mesurées sur 898), détail et limites Vercel dans `docs/CURRENTS.md`, section « En réserve ».

### Accessibilité (proche du SEO)
- Bon point : `alt` renseignés, `h1` uniques, sections avec `aria-labelledby`.
- À vérifier : contrastes, navigation au clavier.

## À faire (par priorité)

1. [ ] Ajouter `metadata` (titre + description) à `/`, `/about`, `/encyclopedia` et un modèle de titre dans le layout (`%s | kokorok`).
2. [ ] Décider de la langue du site et corriger `lang`.
3. [ ] Passer la fiche détaillée en rendu serveur avec `generateStaticParams` et `generateMetadata`.
4. [ ] Créer `app/sitemap.ts` et `app/robots.ts`.
5. [ ] Définir `metadataBase` avec l'URL de production, après le déploiement.
6. [ ] Ajouter Open Graph (titre, description, image) et un favicon.
7. [ ] Ajouter du JSON-LD (par exemple `WebSite` sur l'accueil).
8. [ ] Passer les images en `next/image` avec dimensions.
9. [ ] Après la mise en ligne : lancer Lighthouse (SEO, performance, accessibilité) et noter les scores ci-dessous.

## Suivi des mesures

| Date | Outil | SEO | Perf. | Accessibilité | Notes |
|---|---|---|---|---|---|
| — | — | — | — | — | Pas encore de mesure (site non déployé). |

## Historique

- 2026-12-05 : création du fichier à partir d'une lecture du code.
- 2026-12-11 : plan de rendu serveur avec l'API validé (non codé), `<h3>` des cartes à passer en `<h2>`, `next/image` mis en réserve.
