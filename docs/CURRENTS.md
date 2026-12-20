# CURRENTS — état du projet

Dernière mise à jour : 2026-12-20 (cartes des régions en WebP, DOM de `/botw-regions` simplifié)

**Objectif : mettre en ligne kokorok pour le devoir de web design** (rendu le 20/12/2026 à 23h59).

Répartition des documents : voir le tableau de `AGENTS.md`. Ici : l'état seulement. Les raisons des choix sont dans `docs/CHOIX_TECHNIQUES.md`, les tests dans `AI_LOG.md`.

## Reprendre le projet

1. `npm install` (si `node_modules` est absent).
2. `npm run dev`, puis ouvrir http://localhost:5173.
3. Avant de coder : lire `AGENTS.md` et les guides de `node_modules/next/dist/docs/` (cette version de Next a des changements cassants).
4. Avant la mise en ligne : `npm run lint` puis `npm run build`.

Branche de travail : `dev`. Les données viennent de l'API (`lib/api.ts`) ; le script `script/fetch-items.mts` et `public/data/*.json` ne sont plus utilisés.

État git au 2026-12-20 : `main` contient le code de la PR #9. Restent à commiter (par Yann) : les cartes WebP (`public/images/regions/`), `components/RegionMap.tsx` et `components/RegionExplorer.tsx`, les deux `error.tsx` (commentaires), les documents (`README.md`, `docs/*`, `AGENTS.md`, `AI_LOG.md`) et les captures `docs/*.png` et `docs/captures/`.

## Fait

- Page des régions allégée : les 15 cartes en WebP (1,7 Mo → 1,0 Mo) et seule la région choisie dans le HTML (`docs/CHOIX_TECHNIQUES.md` §2). EcoIndex avait donné D (986 éléments) avant ce changement ; Lighthouse mobile 91 après le WebP (README §7).
- Captures d'écran : 18 PNG allégés (6 pages × mobile, tablette, desktop) dans `docs/` et `docs/captures/`, affichées dans le README §6. Ce ne sont pas des fichiers du site (aucun effet sur le build ni sur les mesures).
- Lighthouse (PageSpeed Insights) relevé sur les 6 pages, mobile et bureau : README §7. EcoIndex relevé sur les 6 pages (README §7).
- README complété : justification de Tailwind (§2), captures (§6), scores (§7), démarche (§9). Dossier `data/` renommé `lib/` partout dans les documents.
- Nettoyage : `lib/item.tsx` supprimé, code commenté de `script/fetch-items.mts` retiré (commit `d12a43c`).
- Images : `width` et `height` sur les cartes et la fiche, chargement différé des cartes après la 8e, `100svh` sur `body`, images de carte agrandies (`docs/CHOIX_TECHNIQUES.md` §12, commit `99dbf4e`).
- Zoom de la barre de recherche sur iPhone corrigé (texte à 17,8 px sous 768 px, `docs/CHOIX_TECHNIQUES.md` §11) : validé par Yann, à rouvrir si le défaut revient.
- Bouton « Back » de la fiche : recherche et page dans l'adresse, retour à la même liste (`docs/CHOIX_TECHNIQUES.md` §10) : testé par Yann, entrée 5 d'`AI_LOG.md` terminée.
- Page des régions de BOTW (`/botw-regions`), avec zoom sur les cartes : testée par Yann, entrée 3 d’`AI_LOG.md` terminée.
- Migration de React vers Next.js (partie encyclopédie).
- Slugs dans les URLs, fiche détaillée en composant serveur avec `generateStaticParams`.
- Pages : accueil, « à propos », mentions légales, 404.
- Encyclopédie : choix du jeu, filtre par catégorie, recherche par nom, pagination, fiche détaillée.
- Migration vers l'API Hyrule Compendium : codée, testée par Yann (sauf le responsive), entrée 1 d'`AI_LOG.md` terminée. Écarts connus : voir `docs/CHOIX_TECHNIQUES.md` §3.
- `error.tsx` pour l'encyclopédie.
- Mise en commun des styles répétés (`docs/CHOIX_TECHNIQUES.md` §7).
- Polices auto-hébergées avec `next/font`, page active signalée dans la navbar, CSS inutilisé du footer supprimé.
- Migration du responsive vers Tailwind : plus aucun `@media` de largeur. Fusionnée dans `dev`, puis `dev` dans `main`.
- Effets visuels : apparition des cartes et des pages, onde au clic (`docs/CHOIX_TECHNIQUES.md` §9), validés par Yann.
- Responsive et effets visuels testés par Yann.
- Filtres par catégorie (3 par ligne sous 768 px, sans défilement) et icônes SVG (filtres, navbar, accueil) : testés et validés par Yann.
- Dernières icônes (cartes d’échange, accueil, « à propos ») et crédits des icônes (« à propos », mentions légales) : validés par Yann.

## En cours

- **Commit et mise en ligne des documents et des captures** : voir « État git » plus haut. Après la fusion dans `main`, vérifier le README sur GitHub.
- **Page des régions** : tester le changement de région, le zoom, le clavier et le mobile (320 px) après la simplification du DOM, puis remesurer EcoIndex une fois en ligne (README §7).
- **CLS de `/encyclopedia` sur mobile** (0,503, performance 79) : cause inconnue, voir `docs/CHOIX_TECHNIQUES.md` §12.

## À faire

### Exigences du devoir (voir `docs/EVALUATION.md`)

- [ ] Comprendre le CLS de `/encyclopedia` sur mobile (0,503) et celui de `/` et `/botw-regions` (0,189) : optionnel, mais c'est la seule note de performance sous 85.
- [ ] Réécrire la spécification de l'entrée 4 d'`AI_LOG.md` avec les mots de Yann (elle est surtout rédigée par l'IA), ou préparer l'explication pour la soutenance.
- [ ] Envoyer le mail de rendu (voir `docs/EVALUATION.md`, « Rendu »). L'envoi est fait par Yann.

#### Exigences obligatoires : état au 2026-12-19

| Exigence | État | Constat |
|---|---|---|
| Mise en page qui change de structure sur au moins 2 supports | ✅ | Codé en Tailwind, testé par Yann. |
| Aucun défilement horizontal de 320 à 1920 px, sans `overflow-x: hidden` | ✅ | Règle retirée de `body` ; mesuré le 2026-12-15 dans Edge sans fenêtre (9 pages, 11 largeurs). Captures prises sur un vrai téléphone le 2026-12-19, pas de test de défilement dédié. |
| Au moins 3 endpoints d'une même API exploités | ✅ | `all`, `category` et `regions/all` (`lib/api.ts`). |
| Au moins 2 routes | ✅ | `/`, `/about`, `/encyclopedia`, `/encyclopedia/[game]/[slug]`, `/botw-regions`, `/mentions-legales`. |
| Réponses d'API typées | ✅ | `ApiResponse` dans `lib/api.ts`. |
| Clé d'API côté serveur, `.env*` et `node_modules` non versionnés | ✅ | Pas de clé ; `.env*` et `/node_modules` sont dans `.gitignore`. Si une clé apparaît : ajouter `.env.example` et `!.env.example` au `.gitignore`. |
| `npm run build` sans erreur | ✅ | Relancé le 2026-12-19 (910 pages) ; `npm run lint` : 0 erreur, 6 avertissements `<img>` connus. |
| Déploiement Vercel public | ✅ | En ligne, y compris `/botw-regions` (mesurée par Lighthouse le 2026-12-19). Dépôt GitHub public. |
| `AI_LOG.md`, 3 entrées minimum | ✅ | Entrées 1 (API), 2 (responsive) et 3 (régions) terminées ; entrée 4 (effets) testée, spécification en grande partie rédigée par l'IA. |

Points valorisés : route dynamique ✅, `loading.tsx` ✅, `error.tsx` ✅, historique « données simulées puis API réelle » ⚠️ (lisible dans les commits, mais le passage à l'API est dans un commit mêlé à d'autres changements : expliqué dans le README §9), Lighthouse : relevé le 2026-12-19 (README §7), tout ≥ 90 sauf `/encyclopedia` mobile (performance 79), seuils justifiés dans le README ✅.


### Mise en ligne

- URL en ligne : https://kokorok.vercel.app/
- [x] Tests du site en ligne (toutes les pages, fiches des deux jeux, 404, images) et accessibilité à la main (contrastes, clavier, titres) : faits, confirmés par Yann le 2026-12-19. Détail non consigné ; ne rien ajouter à `AI_LOG.md` que Yann ne fournit pas.

### Améliorations techniques

- SEO : prévu pour une autre version du site, hors rendu du devoir (décision de Yann, 2026-12-19). La liste est dans `docs/SEO.md`.

### Plus tard (hors devoir)

- [ ] Fonctionnalités d'échange et de partage de créations (annoncées « à venir » sur le site).

## Points d'attention

- `public/data/*.json` est versionné mais plus lu : relancer le script de fetch change ces fichiers.
