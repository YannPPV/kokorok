# CURRENTS — état du projet

Dernière mise à jour : 2026-12-05

**Objectif : mettre en ligne Korok Swap pour le devoir de web design.**

## Reprendre le projet

1. `npm install` (si `node_modules` est absent).
2. `npm run dev`, puis ouvrir http://localhost:5173.
3. Pour rafraîchir les données depuis l'API : `node --experimental-strip-types script/fetch-items.mts` (ou `npx tsx script/fetch-items.mts`). Cela réécrit `public/data/botw.json` et `public/data/totk.json`.
4. Avant de coder : lire `AGENTS.md` et les guides dans `node_modules/next/dist/docs/` (cette version de Next a des changements cassants).
5. Vérifier avant la mise en ligne : `npm run lint` puis `npm run build`.

Branche de travail : `dev`. Dernier état connu : arbre propre, dernier commit « ajout mentions légales ».

## Fait

- Migration de React vers Next.js (partie encyclopédie).
- Passage de l'identifiant au slug dans les URLs.
- Page d'accueil, page « à propos », mentions légales, page 404.
- Encyclopédie avec choix du jeu, filtre par catégorie et fiche détaillée.
- Mention des fonctionnalités à venir.

## En cours

- Rien de noté pour l'instant. À remplir au début de chaque session.

## À faire

### Priorité : exigences du devoir (voir `docs/EVALUATION.md`, rendu le 20/12/2026 à 23h59)
- [x] `AI_LOG.md` créé à la racine (modèle prêt, **0 entrée sur 3 minimum**). Chaque entrée exige une spécification écrite par Yann avant le prompt.
- [x] README rédigé (2026-12-05). Il reste à compléter : URL en ligne, public cible, justification du CSS et des seuils, captures, scores.
- [ ] Corriger les exigences non remplies (tableau ci-dessous).
- [ ] Relever les scores Lighthouse (mobile) et EcoIndex sur la version compilée.

#### Exigences obligatoires : état au 2026-12-05

| Exigence | État | Constat |
|---|---|---|
| Mise en page qui change de structure sur au moins 2 supports | ⚠️ à tester | Media queries présentes (420 à 1100 px), mais jamais testées à 320 / 768 / 1280 px. |
| Au moins 3 endpoints d'une même API exploités | ❌ | Un seul endpoint (`/compendium/all`), appelé par le script et non par l'application. |
| Au moins 2 routes | ✅ | `/`, `/about`, `/encyclopedia`, `/encyclopedia/[game]/[slug]`, `/mentions-legales`. |
| Réponses d'API typées | ⚠️ | Types définis dans `types/items.ts`, mais `response.json()` renvoie `any` dans `data/item.tsx` et dans le script. |
| Clé d'API côté serveur, `.env*` et `node_modules` non versionnés | ✅ | Pas de clé ; `.env*` et `/node_modules` sont dans `.gitignore`. |
| `.env.example` | ✅ non applicable | Pas de clé. Si une clé apparaît : ajouter `!.env.example` au `.gitignore` (`.env*` l'ignore sinon). |
| `npm run build` sans erreur | ✅ | Build réussi le 2026-12-05. |
| Déploiement Vercel public | ❌ | Aucune trace de déploiement. |
| `AI_LOG.md`, 3 entrées minimum | ❌ | Fichier créé, 0 entrée. |

Points valorisés : route dynamique ✅, `loading.tsx` ✅, `error.tsx` ❌, historique « données simulées puis API réelle » ❌ (non visible dans les commits), Lighthouse ≥ 85 ❓ (non mesuré), seuils justifiés dans le README ❌ (à rédiger).

Autres constats : `npm run lint` donne 1 erreur (`app/encyclopedia/page.tsx:38`, `setState` dans un `useEffect`) et 3 avertissements (`<img>`). Le sujet demande des services dans `lib/` : le projet utilise `data/`.

### Priorité : mise en ligne (devoir)
- [ ] Vérifier que `npm run build` passe sans erreur.
- [ ] Choisir l'hébergeur (Vercel est le plus simple pour Next.js) et déployer depuis `main`.
- [ ] Tester le site en ligne : toutes les pages, les fiches des deux jeux, la 404.
- [ ] Vérifier le responsive (mobile, tablette, desktop).
- [ ] Vérifier l'accessibilité : contrastes, `alt` des images, navigation clavier, titres.
- [ ] Remplacer le `README.md` (encore celui de `create-next-app`) par une vraie présentation, avec l'URL du site.

### Améliorations techniques
- [ ] Rendre la fiche détaillée (`app/encyclopedia/[game]/[slug]/page.tsx`) côté serveur avec `generateStaticParams`, au lieu du `'use client'` + `useEffect` actuel.
- [ ] Le bouton « Back » renvoie toujours à `/encyclopedia` : conserver le jeu et la catégorie choisis.
- [ ] SEO : suivre et traiter la liste de `docs/SEO.md` (métadonnées par page, `lang`, sitemap, robots, Open Graph).
- [ ] Supprimer le code commenté (`allItems`) dans `script/fetch-items.mts`.

### Plus tard (hors devoir)
- [ ] Fonctionnalités d'échange et de partage de créations (annoncées « à venir » sur le site).

## Points d'attention

- Les images viennent de l'API Hyrule Compendium : vérifier qu'elles s'affichent en production.
- `public/data/*.json` est versionné : relancer le script de fetch change ces fichiers.
- Le bloc `nextjs-agent-rules` d'`AGENTS.md` est régénéré par `next dev` : ne pas le modifier.
