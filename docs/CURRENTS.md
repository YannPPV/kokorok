# CURRENTS — état du projet

Dernière mise à jour : 2026-12-14 (effets visuels codés, non commités ; responsive à tester par Yann ; page des régions : spécification à écrire)

**Objectif : mettre en ligne kokorok pour le devoir de web design** (rendu le 20/12/2026 à 23h59).

Répartition des documents : voir le tableau de `AGENTS.md`. Ici : l'état seulement. Les raisons des choix sont dans `docs/CHOIX_TECHNIQUES.md`, les tests dans `AI_LOG.md`.

## Reprendre le projet

1. `npm install` (si `node_modules` est absent).
2. `npm run dev`, puis ouvrir http://localhost:5173.
3. Avant de coder : lire `AGENTS.md` et les guides de `node_modules/next/dist/docs/` (cette version de Next a des changements cassants).
4. Avant la mise en ligne : `npm run lint` puis `npm run build`.

Branche de travail : `dev`. La migration du responsive se fait sur `fact/css`, créée à partir de `dev` (essai, à fusionner si Yann le garde). Les données viennent de l'API (`data/api.ts`) ; le script `script/fetch-items.mts` et `public/data/*.json` ne sont plus utilisés.

## Fait

- Migration de React vers Next.js (partie encyclopédie).
- Slugs dans les URLs, fiche détaillée en composant serveur avec `generateStaticParams`.
- Pages : accueil, « à propos », mentions légales, 404.
- Encyclopédie : choix du jeu, filtre par catégorie, recherche par nom, pagination, fiche détaillée.
- Migration vers l'API Hyrule Compendium : codée, testée par Yann (sauf le responsive), entrée 1 d'`AI_LOG.md` terminée. Écarts connus : voir `docs/CHOIX_TECHNIQUES.md` §3.
- `error.tsx` pour l'encyclopédie.
- Mise en commun des styles répétés (`docs/CHOIX_TECHNIQUES.md` §7).
- Polices auto-hébergées avec `next/font`, page active signalée dans la navbar, CSS inutilisé du footer supprimé.
- README rédigé (reste à compléter, voir plus bas).
- Migration du responsive vers Tailwind sur `fact/css` : plus aucun `@media` de largeur (à fusionner dans `dev` si Yann la garde).
- Effets visuels : apparition des cartes et des pages, onde au clic (`docs/CHOIX_TECHNIQUES.md` §9), validés par Yann.

## En cours

- **Page des régions de BOTW** (3e endpoint) : choix validé, rien de codé. **Yann doit d'abord écrire la spécification** dans `AI_LOG.md`, entrée 3. Décisions : `docs/CHOIX_TECHNIQUES.md` §2.
- **Effets visuels** : à commiter ; vérifications à cocher dans `AI_LOG.md`, entrée 4.
- **Tests du responsive** : **restent à faire** à 320 / 768 / 1280 px (et 767 / 1279 px), avec la nouvelle navbar. Défaut connu : la barre des catégories défile entre 768 et environ 860 px (grands boutons voulus par Yann).

## À faire

### Exigences du devoir (voir `docs/EVALUATION.md`)

- [ ] Corriger les exigences non remplies (tableau ci-dessous).
- [ ] Relever les scores Lighthouse (mobile) et EcoIndex sur la version compilée.
- [ ] Compléter le README : URL en ligne, public cible, justification du CSS et des seuils, captures, scores.

#### Exigences obligatoires : état au 2026-12-14

| Exigence | État | Constat |
|---|---|---|
| Mise en page qui change de structure sur au moins 2 supports | ⚠️ à finir de tester | Codé en Tailwind (voir « En cours »). |
| Au moins 3 endpoints d'une même API exploités | ⚠️ 2 sur 3 | `all` et `category` (`data/api.ts`). Le 3e sera `regions/all` (page des régions de BOTW) : voir « En cours » et `docs/CHOIX_TECHNIQUES.md` §2. |
| Au moins 2 routes | ✅ | `/`, `/about`, `/encyclopedia`, `/encyclopedia/[game]/[slug]`, `/mentions-legales`. |
| Réponses d'API typées | ✅ | `ApiResponse` dans `data/api.ts`. |
| Clé d'API côté serveur, `.env*` et `node_modules` non versionnés | ✅ | Pas de clé ; `.env*` et `/node_modules` sont dans `.gitignore`. Si une clé apparaît : ajouter `.env.example` et `!.env.example` au `.gitignore`. |
| `npm run build` sans erreur | ✅ | Relancé le 2026-12-14. |
| Déploiement Vercel public | ✅ | Déployé (confirmé par Yann le 2026-12-14). URL à noter ici. |
| `AI_LOG.md`, 3 entrées minimum | ⚠️ | 1 entrée terminée (API) ; entrée 2 (responsive) remplie, quelques tests restants ; entrée 3 (régions) ouverte, spécification à écrire ; entrée 4 (effets) sans vérifications manuelles, spécification en grande partie rédigée par l'IA. |

Points valorisés : route dynamique ✅, `loading.tsx` ✅, `error.tsx` ✅, historique « données simulées puis API réelle » ❌ (à faire par le commit séparé), Lighthouse ≥ 85 ❓ (non mesuré), seuils justifiés dans le README ❌.

Autre constat : le sujet demande des services dans `lib/`, le projet utilise `data/`.

### Mise en ligne

- [ ] Noter l'URL Vercel ici et dans le README.
- [ ] Tester le site en ligne : toutes les pages, les fiches des deux jeux, la 404, les images en production.
- [ ] Vérifier l'accessibilité : contrastes, `alt`, navigation clavier, titres.

### Améliorations techniques

- [ ] Bouton « Back » de la fiche : conserver le jeu et la catégorie (repoussé par Yann le 2026-12-11 ; possible maintenant que le jeu et la catégorie sont dans l'adresse).
- [ ] Supprimer le scroll horizontal de la zone des catégories (encyclopédie), repoussé par Yann.
- [ ] Barre des catégories : petite barre de défilement verticale (dépassement de 1 px).
- [ ] SEO : suivre la liste de `docs/SEO.md`.
- [ ] Supprimer le code commenté (`allItems`) dans `script/fetch-items.mts`.
- [ ] `next/image` (en réserve, Yann décidera) : voir `docs/CHOIX_TECHNIQUES.md` §5. Si gardé, ce sera une nouvelle entrée d'`AI_LOG.md`, avec sa spécification écrite par Yann avant le code.

### Plus tard (hors devoir)

- [ ] Fonctionnalités d'échange et de partage de créations (annoncées « à venir » sur le site).

## Points d'attention

- `public/data/*.json` est versionné mais plus lu : relancer le script de fetch change ces fichiers.
- Le bloc `nextjs-agent-rules` d'`AGENTS.md` est régénéré par `next dev` : ne pas le modifier.
