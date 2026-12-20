# CURRENTS — état du projet

Dernière mise à jour : 2026-12-20

kokorok est une encyclopédie des objets de *Breath of the Wild* et *Tears of the Kingdom*, réalisée pour le devoir de web design (rendu le 20/12/2026 à 23h59). Le lancement du projet est décrit dans le README (§3).

Répartition des documents : les raisons des choix sont dans `docs/CHOIX_TECHNIQUES.md`, les tests dans `AI_LOG.md`, les mesures dans le README (§7).

Les données viennent de l'API (`lib/api.ts`). L'ancienne lecture d'un JSON local a été supprimée (elle reste dans l'historique Git). Le site est en ligne : https://kokorok.vercel.app/

## Exigences du devoir : état au 2026-12-20

| Exigence | État | Constat |
|---|---|---|
| Mise en page qui change de structure sur au moins 2 supports | ✅ | Codé en Tailwind (seuils 768 et 1280 px), testé. |
| Aucun défilement horizontal de 320 à 1920 px, sans `overflow-x: hidden` | ✅ | Règle retirée de `body` ; mesuré le 2026-12-15 dans Edge sans fenêtre (9 pages, 11 largeurs). |
| Au moins 3 endpoints d'une même API exploités | ✅ | `all`, `category` et `regions/all` (`lib/api.ts`). |
| Au moins 2 routes | ✅ | `/`, `/about`, `/encyclopedia`, `/encyclopedia/[game]/[slug]`, `/botw-regions`, `/mentions-legales`. |
| Réponses d'API typées | ✅ | `ApiResponse` dans `lib/api.ts`, types dans `types/`. |
| Clé d'API côté serveur, `.env*` et `node_modules` non versionnés | ✅ | Pas de clé ; `.env*` et `/node_modules` sont dans `.gitignore`. |
| `npm run build` sans erreur | ✅ | Relancé le 2026-12-19 (910 pages) ; `npm run lint` : 0 erreur, 6 avertissements `<img>` connus. |
| Déploiement Vercel public | ✅ | En ligne, dépôt GitHub public. |
| `AI_LOG.md`, 3 entrées minimum | ✅ | 5 entrées. La spécification de l'entrée 4 (effets visuels) a été en grande partie rédigée par l'IA : c'est indiqué dans l'entrée. |

Points valorisés : route dynamique de détail ✅, `loading.tsx` ✅, `error.tsx` ✅, historique « données simulées puis API réelle » ⚠️ (lisible dans les commits, mais le passage à l'API est dans un commit mêlé à d'autres changements : expliqué dans le README §9), Lighthouse mobile ≥ 85 : atteint sur toutes les pages sauf `/encyclopedia` (performance 79, README §7), seuils justifiés dans le README ✅.

## Fait

- Encyclopédie : choix du jeu, filtre par catégorie, recherche par nom, pagination, fiche détaillée avec slugs dans les URLs (`generateStaticParams`).
- Pages : accueil, « à propos », mentions légales, 404, régions de BOTW (`/botw-regions`, avec zoom sur les cartes).
- Migration vers l'API Hyrule Compendium, avec `error.tsx` pour l'encyclopédie et les régions (`docs/CHOIX_TECHNIQUES.md` §2 et §3).
- Responsive en Tailwind : plus aucun `@media` de largeur (`docs/CHOIX_TECHNIQUES.md` §6).
- Bouton « Back » de la fiche : recherche et page dans l'adresse (`docs/CHOIX_TECHNIQUES.md` §10).
- Effets visuels : apparition des cartes et des pages, onde au clic (`docs/CHOIX_TECHNIQUES.md` §9).
- Filtres par catégorie sur une ligne ou trois par ligne sous 768 px, icônes SVG (filtres, navbar, accueil, « à propos »), crédits des icônes.
- Polices auto-hébergées avec `next/font`, page active signalée dans la navbar.
- Zoom de la barre de recherche sur iPhone corrigé (`docs/CHOIX_TECHNIQUES.md` §11).
- Images : `width` et `height`, chargement différé des cartes après la 8e (`docs/CHOIX_TECHNIQUES.md` §12).
- Page des régions allégée : 15 cartes en WebP (1,7 Mo → 1,0 Mo) et seule la région choisie dans le HTML (`docs/CHOIX_TECHNIQUES.md` §2).
- Lighthouse et EcoIndex relevés sur les 6 pages (README §7) ; captures d'écran dans `docs/` et `docs/captures/` (README §6).
- Nettoyage : `lib/item.tsx`, `script/fetch-items.mts` et `public/data/*.json` supprimés (devenus inutiles).

## Limites connues

- CLS élevé sur mobile : 0,503 sur `/encyclopedia` (performance 79) et 0,189 sur `/` et `/botw-regions`. La cause n'est pas identifiée (`docs/CHOIX_TECHNIQUES.md` §12).
- Les régions n'existent que pour BOTW (l'API ne les fournit pas pour TOTK).
- Le référencement n'est pas traité dans cette version (`docs/SEO.md`).

## Évolutions prévues (hors devoir)

- Fonctionnalités d'échange et de partage de créations (annoncées « à venir » sur le site).
