# SEO — état actuel

Dernière mise à jour : 2026-12-15 (`next/image` non retenu)

Ce fichier suit l'état du référencement de kokorok. Il est basé sur une lecture du code, pas sur un audit du site en ligne (site déployé, pas encore audité). À mettre à jour dès qu'un point change.

Légende : ✅ fait · ⚠️ partiel ou à corriger · ❌ manquant

## Résumé

| Domaine | État | Remarque |
|---|---|---|
| Titre et description par page | ⚠️ | Seules les mentions légales et la page des régions ont un titre et une description. Les autres pages n'ont que le titre global. |
| Balise `lang` | ⚠️ | `lang="fr"` mais le contenu est surtout en anglais. |
| Structure des titres (h1/h2) | ✅ | Un seul `h1` par page. `components/ItemCard.tsx` utilise maintenant un `<h2>` sous le `<h1>` (corrigé le 2026-12-11, plus de niveau sauté). |
| Images (`alt`) | ✅ | Fiches et cartes : `alt` = nom de l'objet. Cartes des régions : `alt` = « Map of the … region ». Image 404 : `alt=""` (décorative). |
| Rendu serveur des pages | ⚠️ | Fait le 2026-12-11 : la fiche est un composant serveur pré-généré au build (898 fiches, `generateStaticParams`) et la liste est rendue côté serveur (jeu et catégorie dans l'adresse), données de l'API en cache. Reste : la liste lit `searchParams`, donc elle est rendue à la demande (coque statique + contenu en flux), pas pré-générée. `generateMetadata` des fiches non fait. |
| `robots.txt` / sitemap | ❌ | Aucun fichier. |
| Open Graph / réseaux sociaux | ❌ | Aucune balise. |
| Favicon / icônes | ✅ | `app/icon.png` (192 px, multiple de 48 comme le demande Google) et `app/apple-icon.png`. Google ne l'affichera qu'après mise en ligne et indexation. |
| Données structurées (JSON-LD) | ❌ | Aucune. |
| URLs | ✅ | Slugs lisibles : `/encyclopedia/[game]/[slug]`, et `/botw-regions`. |
| Page 404 | ✅ | `app/not-found.tsx` existe. |

## Détail par point

### Titres et descriptions
- `app/layout.tsx` définit seulement `title: 'kokorok'`, sans description ni modèle de titre.
- `app/mentions-legales/page.tsx` et `app/botw-regions/page.tsx` ont un `title` et une `description`.
- Manque : `metadata` pour `/`, `/about`, `/encyclopedia`.
- Manque : `generateMetadata` pour les fiches (titre = nom de l'objet, description = description de l'objet). Possible : la fiche est maintenant un composant serveur.

### Langue
- `<html lang="fr">` dans `app/layout.tsx`, mais les pages d'accueil, « à propos » et l'encyclopédie sont rédigées en anglais. Les mentions légales et la page 404 sont en français.
- À décider : passer le site en anglais (`lang="en"`) ou traduire le contenu. Pour un devoir noté en France, le français peut être attendu.

### Rendu côté serveur (le plus gros chantier)
- Fait : `app/encyclopedia/page.tsx` et la fiche sont des composants serveur. La fiche est pré-générée pour les deux jeux (`generateStaticParams`). Choix et appels API : `docs/CHOIX_TECHNIQUES.md` §2 à §4.
- La liste dépend de `searchParams` : son contenu est envoyé à la demande (coque et titre statiques). Le HTML envoyé contient bien les cartes (vérifié avec `curl` sur `next start`), mais ce n'est pas du statique pur.
- Une fiche inconnue affiche la page 404 avec `noindex`, mais le code HTTP est 200 (flux dû à `loading.tsx`). À surveiller pour le référencement.

### Indexation
- Pas de `app/robots.ts` ni de `app/sitemap.ts`. À créer, avec les URLs de toutes les fiches une fois `generateStaticParams` en place.
- Pas d'URL canonique définie (`metadataBase` absent dans `app/layout.tsx`). Nécessaire une fois le domaine connu.

### Réseaux sociaux
- Pas de balises Open Graph ni Twitter. Ajouter `openGraph` dans `metadata` (titre, description, image) pour un bel aperçu au partage.

### Performance (influence le SEO)
- Les images des objets sont des `<img>` simples venant de l'API externe : pas d'optimisation, pas de `width`/`height`. Risque de décalage de mise en page. `next/image` n'est pas retenu : voir `docs/CHOIX_TECHNIQUES.md` §5.

- Les polices sont auto-hébergées (`docs/CHOIX_TECHNIQUES.md` §8).

### Accessibilité (proche du SEO)
- Bon point : `alt` renseignés, `h1` uniques, sections avec `aria-labelledby`.
- À vérifier : contrastes, navigation au clavier.

## À faire (par priorité)

1. [ ] Ajouter `metadata` (titre + description) à `/`, `/about`, `/encyclopedia` et un modèle de titre dans le layout (`%s | kokorok`).
2. [ ] Décider de la langue du site et corriger `lang`.
3. [ ] Ajouter `generateMetadata` aux fiches (la fiche est déjà un composant serveur avec `generateStaticParams`).
4. [ ] Créer `app/sitemap.ts` et `app/robots.ts`.
5. [ ] Définir `metadataBase` avec l'URL de production, après le déploiement.
6. [ ] Ajouter Open Graph (titre, description, image).
7. [ ] Ajouter du JSON-LD (par exemple `WebSite` sur l'accueil).
8. [ ] Après la mise en ligne : lancer Lighthouse (SEO, performance, accessibilité) et noter les scores ci-dessous.

## Suivi des mesures

| Date | Outil | SEO | Perf. | Accessibilité | Notes |
|---|---|---|---|---|---|
| — | — | — | — | — | Pas encore de mesure. |

## Historique

- 2026-12-05 : création du fichier à partir d'une lecture du code.
- 2026-12-11 : rendu serveur de la fiche et de la liste (migration API), `<h3>` des cartes passé en `<h2>`, `next/image` mis en réserve.
- 2026-12-13 : logo du site utilisé comme favicon et icône iOS.
- 2026-12-14 : polices passées en `next/font`.
- 2026-12-14 : page `/botw-regions` avec titre, description et les 15 régions dans le HTML.
- 2026-12-15 : `next/image` non retenu, les images restent en `<img>`.
