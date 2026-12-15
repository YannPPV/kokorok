# CURRENTS — état du projet

Dernière mise à jour : 2026-12-15 (zoom de la barre de recherche corrigé)

**Objectif : mettre en ligne kokorok pour le devoir de web design** (rendu le 20/12/2026 à 23h59).

Répartition des documents : voir le tableau de `AGENTS.md`. Ici : l'état seulement. Les raisons des choix sont dans `docs/CHOIX_TECHNIQUES.md`, les tests dans `AI_LOG.md`.

## Reprendre le projet

1. `npm install` (si `node_modules` est absent).
2. `npm run dev`, puis ouvrir http://localhost:5173.
3. Avant de coder : lire `AGENTS.md` et les guides de `node_modules/next/dist/docs/` (cette version de Next a des changements cassants).
4. Avant la mise en ligne : `npm run lint` puis `npm run build`.

Branche de travail : `dev`. Les données viennent de l'API (`data/api.ts`) ; le script `script/fetch-items.mts` et `public/data/*.json` ne sont plus utilisés.

## Fait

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
- README rédigé (reste à compléter, voir plus bas).
- Migration du responsive vers Tailwind : plus aucun `@media` de largeur. Fusionnée dans `dev`, puis `dev` dans `main`.
- Effets visuels : apparition des cartes et des pages, onde au clic (`docs/CHOIX_TECHNIQUES.md` §9), validés par Yann.
- Responsive et effets visuels testés par Yann.
- Filtres par catégorie (3 par ligne sous 768 px, sans défilement) et icônes SVG (filtres, navbar, accueil) : testés et validés par Yann.
- Dernières icônes (cartes d’échange, accueil, « à propos ») et crédits des icônes (« à propos », mentions légales) : validés par Yann.

## En cours

- **Vitesse d'affichage de l'encyclopédie** : animation des cartes raccourcie et `preconnect` vers l'API ajoutés. Reste : essai par Yann, commit.
- **Page des régions** : refactorisation testée par Yann (zoom sur téléphone compris, `AI_LOG.md`, entrée 3). Reste : vérifier que `/botw-regions` répond en ligne (`main` est à jour).

## À faire

### Exigences du devoir (voir `docs/EVALUATION.md`)

- [ ] Corriger les exigences non remplies (tableau ci-dessous).
- [ ] Relever les scores Lighthouse (mobile) et EcoIndex sur la version compilée.
- [ ] Compléter le README : justification du choix de Tailwind, captures, scores.

#### Exigences obligatoires : état au 2026-12-14

| Exigence | État | Constat |
|---|---|---|
| Mise en page qui change de structure sur au moins 2 supports | ✅ | Codé en Tailwind, testé par Yann. |
| Aucun défilement horizontal de 320 à 1920 px, sans `overflow-x: hidden` | ✅ | Règle retirée de `body` ; mesuré le 2026-12-15 dans Edge sans fenêtre (9 pages, 11 largeurs). Pas testé sur un vrai téléphone. |
| Au moins 3 endpoints d'une même API exploités | ✅ | `all`, `category` et `regions/all` (`data/api.ts`). |
| Au moins 2 routes | ✅ | `/`, `/about`, `/encyclopedia`, `/encyclopedia/[game]/[slug]`, `/botw-regions`, `/mentions-legales`. |
| Réponses d'API typées | ✅ | `ApiResponse` dans `data/api.ts`. |
| Clé d'API côté serveur, `.env*` et `node_modules` non versionnés | ✅ | Pas de clé ; `.env*` et `/node_modules` sont dans `.gitignore`. Si une clé apparaît : ajouter `.env.example` et `!.env.example` au `.gitignore`. |
| `npm run build` sans erreur | ✅ | Relancé le 2026-12-14. |
| Déploiement Vercel public | ✅ | Déployé (confirmé par Yann le 2026-12-14). La page des régions n'est pas encore en ligne. |
| `AI_LOG.md`, 3 entrées minimum | ✅ | Entrées 1 (API), 2 (responsive) et 3 (régions) terminées ; entrée 4 (effets) testée, spécification en grande partie rédigée par l'IA. |

Points valorisés : route dynamique ✅, `loading.tsx` ✅, `error.tsx` ✅, historique « données simulées puis API réelle » ❌ (à faire par le commit séparé), Lighthouse ≥ 85 ❓ (non mesuré), seuils justifiés dans le README ✅.

Autre constat : le sujet demande des services dans `lib/`, le projet utilise `data/`.

### Mise en ligne

- URL en ligne : https://kokorok.vercel.app/
- [ ] Tester le site en ligne : toutes les pages, les fiches des deux jeux, la 404, les images en production.
- [ ] Vérifier l'accessibilité : contrastes, `alt`, navigation clavier, titres.

### Améliorations techniques

- [ ] SEO : suivre la liste de `docs/SEO.md`.
- [ ] Supprimer le code commenté (`allItems`) dans `script/fetch-items.mts`.
### Plus tard (hors devoir)

- [ ] Fonctionnalités d'échange et de partage de créations (annoncées « à venir » sur le site).

## Points d'attention

- `public/data/*.json` est versionné mais plus lu : relancer le script de fetch change ces fichiers.
- Le bloc `nextjs-agent-rules` d'`AGENTS.md` est régénéré par `next dev` : ne pas le modifier.
