# CURRENTS — état du projet

Dernière mise à jour : 2026-12-11 (migration API : plan validé, code non écrit ; passage à `next/image` en réserve)

**Objectif : mettre en ligne kokorok pour le devoir de web design.**

## Reprendre le projet

1. `npm install` (si `node_modules` est absent).
2. `npm run dev`, puis ouvrir http://localhost:5173.
3. Pour rafraîchir les données depuis l'API : `node --experimental-strip-types script/fetch-items.mts` (ou `npx tsx script/fetch-items.mts`). Cela réécrit `public/data/botw.json` et `public/data/totk.json`.
4. Avant de coder : lire `AGENTS.md` et les guides dans `node_modules/next/dist/docs/` (cette version de Next a des changements cassants).
5. Vérifier avant la mise en ligne : `npm run lint` puis `npm run build`.

Branche de travail : `dev`. Dernier état connu (2026-12-11) : dernier commit « changement du nom du projet » ; modifications non commitées : `AI_LOG.md`, `docs/CURRENTS.md`, `docs/EVALUATION.md`, `docs/MEMORY.md`, `docs/CHOIX_TECHNIQUES.md`, `docs/SEO.md` (documents seulement, aucun code modifié).

## Fait

- Migration de React vers Next.js (partie encyclopédie).
- Passage de l'identifiant au slug dans les URLs.
- Page d'accueil, page « à propos », mentions légales, page 404.
- Encyclopédie avec choix du jeu, filtre par catégorie et fiche détaillée.
- Mention des fonctionnalités à venir.

## En cours

- Grille responsive de l'encyclopédie en Tailwind : **annulée, à reprendre plus tard** (autre PC). Spécification de Yann et code à rejouer dans `AI_LOG.md`, entrée 1. Penser à commiter `AI_LOG.md` pour le retrouver sur l'autre PC.
- Passage du JSON local à l'API Hyrule Compendium (option B : pages générées au build avec `'use cache'`, pas de back). **Aucun code écrit.** Spécification dans `AI_LOG.md`, entrée 2 : il reste à écrire « autres critères d'acceptation » et le responsive (« à voir plus tard »). Choix et récap des appels : `docs/CHOIX_TECHNIQUES.md`. Risques : `docs/MEMORY.md`. Plan validé par Yann le 2026-12-11 (à coder quand Yann dit « code ») :
  1. `data/api.ts` (nouveau) : `getItemsByGame(game)` (`all`) et `getItemsByCategory(game, category)` (`category`), avec `'use cache'` + `cacheLife('days')`, `response.ok` vérifié, réponse typée `{ data: ApiItem[] }`, ajout de `game` et `slug`, erreur levée si l'API échoue.
  2. `data/item.tsx` : plus utilisé, code gardé, commentaire en haut qui explique pourquoi (pas de code en commentaire).
  3. `app/encyclopedia/page.tsx` : composant serveur, lit `game` et `category` dans l'adresse (valeurs validées : défaut `botw`, catégorie inconnue = toutes), liste derrière un `<Suspense>` « Loading... ». Suppression des `useState` / `useEffect` de chargement.
  4. `components/EncyclopediaList.tsx` (nouveau) : composant client avec recherche par nom, pagination et grille. Remise à la page 1 sans `useEffect` (ce qui supprime l'erreur de lint `app/encyclopedia/page.tsx:38`).
  5. `components/buttonCategory.tsx` et `components/gameSelection.tsx` : boutons et cases à cocher deviennent des `<Link>` avec `aria-current`. `role="toolbar"` devient `role="group"` sur la zone des catégories.
  6. `types/button.ts` (props sans fonctions `setSelect...`) et `types/items.ts` (ajout de `Game` et `Category`, `Item` et `ApiItem` inchangés).
  7. `app/encyclopedia/[game]/[slug]/page.tsx` : composant serveur avec `generateStaticParams` (deux jeux), `find` par slug dans la liste en cache, `notFound()` si inconnu. `DetailsItem` et `loading.tsx` inchangés.
  8. `app/encyclopedia/error.tsx` (nouveau) : message « Data is temporarily unavailable. Please try again later. » avec `role="alert"`.
  9. `components/ItemCard.tsx` : `<h3>` devient `<h2>` (la page n'a pas de `<h2>` entre le `<h1>` et la carte).
  10. `script/fetch-items.mts` : commentaire en haut (plus utilisé par l'application). `public/data/*.json` : plus lus, laissés en place.
  11. Après le code : `npm run lint`, `npm run build`, compléter l'entrée 2 de `AI_LOG.md` (prompt, analyse, vérification), mettre à jour `docs/CURRENTS.md` et `docs/SEO.md`.

## À faire

### Priorité : exigences du devoir (voir `docs/EVALUATION.md`, rendu le 20/12/2026 à 23h59)
- [x] `AI_LOG.md` créé à la racine (modèle prêt, **0 entrée sur 3 minimum**). Chaque entrée exige une spécification écrite par Yann avant le prompt.
- [x] README rédigé (2026-12-05). Il reste à compléter : URL en ligne, public cible, justification du CSS et des seuils, captures, scores.
- [ ] Corriger les exigences non remplies (tableau ci-dessous).
- [ ] Relever les scores Lighthouse (mobile) et EcoIndex sur la version compilée.

#### Exigences obligatoires : état au 2026-12-05

| Exigence | État | Constat |
|---|---|---|
| Mise en page qui change de structure sur au moins 2 supports | ⚠️ à tester | Grille Tailwind (2/3/4 colonnes, 12 items par page) **annulée le 2026-12-11** : le code est revenu à l'état du dernier commit (grille CSS 5/4/3/2 colonnes, seuils 1100/860/420 px, jamais testée). Tout le détail pour la refaire est dans `AI_LOG.md`, entrée 1, section 5. |
| Au moins 3 endpoints d'une même API exploités | ❌ | Un seul endpoint (`/compendium/all`), appelé par le script et non par l'application. Décision du 2026-12-10 : migration avec 2 endpoints (`all`, `category`), le 3e (`entry`) est repoussé à plus tard, voir `docs/CHOIX_TECHNIQUES.md`. |
| Au moins 2 routes | ✅ | `/`, `/about`, `/encyclopedia`, `/encyclopedia/[game]/[slug]`, `/mentions-legales`. |
| Réponses d'API typées | ⚠️ | Types définis dans `types/items.ts`, mais `response.json()` renvoie `any` dans `data/item.tsx` et dans le script. |
| Clé d'API côté serveur, `.env*` et `node_modules` non versionnés | ✅ | Pas de clé ; `.env*` et `/node_modules` sont dans `.gitignore`. |
| `.env.example` | ✅ non applicable | Pas de clé. Si une clé apparaît : ajouter `!.env.example` au `.gitignore` (`.env*` l'ignore sinon). |
| `npm run build` sans erreur | ✅ | Build réussi le 2026-12-05. |
| Déploiement Vercel public | ⚠️ | Projet Vercel existant, branché sur `main` (selon Yann). `main` ne contient que le commit initial `create-next-app` : `dev` a 6 commits d'avance, donc le site en ligne n'est pas le vrai site. URL à noter ici. |
| `AI_LOG.md`, 3 entrées minimum | ❌ | 2 entrées commencées, aucune terminée. Entrée 1 (grille Tailwind) : spécification écrite, code annulé, analyse et vérification vides. Entrée 2 (API) : spécification presque complète, code non écrit. Une 3e entrée est possible avec le passage à `next/image` (voir plus bas). |

Points valorisés : route dynamique ✅, `loading.tsx` ✅, `error.tsx` ❌, historique « données simulées puis API réelle » ❌ (non visible dans les commits), Lighthouse ≥ 85 ❓ (non mesuré), seuils justifiés dans le README ❌ (à rédiger).

Autres constats (lint relancé le 2026-12-11) : `npm run lint` donne 1 erreur (`app/encyclopedia/page.tsx:38`, `setState` dans un `useEffect`) et 3 avertissements (`<img>`). Le sujet demande des services dans `lib/` : le projet utilise `data/`.

### Priorité : mise en ligne (devoir)
- [ ] Vérifier que `npm run build` passe sans erreur.
- [ ] Vercel est déjà configuré sur `main`. Fusionner `dev` dans `main` (ou changer la branche de production dans Vercel) pour que le site en ligne soit le bon, puis noter l'URL.
- [ ] Tester le site en ligne : toutes les pages, les fiches des deux jeux, la 404.
- [ ] Vérifier le responsive (mobile, tablette, desktop).
- [ ] Vérifier l'accessibilité : contrastes, `alt` des images, navigation clavier, titres.
- [ ] Remplacer le `README.md` (encore celui de `create-next-app`) par une vraie présentation, avec l'URL du site.

### Améliorations techniques
- [ ] Rendre la fiche détaillée (`app/encyclopedia/[game]/[slug]/page.tsx`) côté serveur avec `generateStaticParams`, au lieu du `'use client'` + `useEffect` actuel. (Fait partie du plan API ci-dessus, point 7.)
- [ ] Le bouton « Back » renvoie toujours à `/encyclopedia` : conserver le jeu et la catégorie choisis. **Repoussé** par Yann (2026-12-11). Possible une fois le jeu et la catégorie dans l'adresse.
- [ ] SEO : suivre et traiter la liste de `docs/SEO.md` (métadonnées par page, `lang`, sitemap, robots, Open Graph).
- [ ] Supprimer le code commenté (`allItems`) dans `script/fetch-items.mts`.

### En réserve : passage de `<img>` à `next/image` (décision de Yann : « on verra si je l'ajoute »)

Rien n'est codé. Ce passage n'est pas dans le plan API. Si Yann le garde, c'est une entrée `AI_LOG.md` à part (la 3e), avec sa propre spécification écrite par lui avant le code.

- **Pourquoi** : `npm run lint` signale 3 avertissements `@next/next/no-img-element` (« LCP plus lent, plus de bande passante ») sur `components/ItemCard.tsx`, `app/encyclopedia/[game]/[slug]/page.tsx` et `app/not-found.tsx`. `next/image` redimensionne, convertit en format moderne, charge à la demande et réserve la place (pas de décalage de mise en page). Utile pour Lighthouse (LCP, CLS) et l'éco-conception (3 points du barème).
- **Mesures faites le 2026-12-11** : les 898 images du JSON (botw + totk) viennent toutes de `https://api.hyrule-compendium.com` et sont toutes différentes. Sur 8 images prises dans les deux jeux et les 5 catégories : toutes en **PNG de 280 × 280 px**, de 67 à 140 Ko. Les 898 n'ont pas été toutes mesurées. Les URLs d'images n'ont pas d'extension (`/v3/compendium/entry/{nom}/image`).
- **Proposition de dimensions** : `width={280}` et `height={280}` (taille d'origine). Le CSS reste maître de la taille affichée (`width: 100%` et `aspect-ratio: 1 / 1` dans `styles/ItemCard.css` lignes 57-60 et `styles/ItemDetail.css` lignes 57 et 116-119). `sizes` à régler selon la vraie grille, donc après avoir rejoué l'entrée 1. `priority` sur l'image de la fiche, pas sur la grille. L'image de `not-found.tsx` est à regarder (`alt=""`, décorative).
- **À faire** : déclarer l'hôte dans `next.config.ts` (`images.remotePatterns`) ; limiter les formats (par exemple WebP seulement) et les largeurs (`images.formats`, `deviceSizes`, `imageSizes`) pour limiter les transformations ; remplacer les 3 `<img>` ; mesurer le gain avec Lighthouse une fois en ligne (aucun chiffre de gain n'a été mesuré).
- **Limites Vercel, offre Hobby** (pages officielles, consultées le 2026-12-11) : 5 000 transformations d'image par mois, 300 000 lectures du cache d'images, 100 000 écritures du cache. Une transformation est comptée à chaque image, taille et format générés pour la première fois. Au-delà de la limite, les nouvelles images renvoient une erreur HTTP 402, et la fonction reste bloquée environ 30 jours : images cassées, sans repli automatique. L'offre Hobby est réservée à un usage non commercial (un devoir de cours convient). Sources : https://vercel.com/docs/image-optimization/limits-and-pricing et https://vercel.com/changelog/increased-hobby-usage-limits-for-image-optimization . Je n'ai pas vérifié le compte Vercel de Yann : regarder l'onglet Usage.
- **Risque** : environ 898 transformations si chaque image n'est demandée que dans une taille et un format ; plus si Next génère plusieurs largeurs et formats. Les robots d'indexation peuvent en déclencher d'autres.

### Plus tard (hors devoir)
- [ ] Fonctionnalités d'échange et de partage de créations (annoncées « à venir » sur le site).

## Points d'attention

- Les images viennent de l'API Hyrule Compendium : vérifier qu'elles s'affichent en production.
- `public/data/*.json` est versionné : relancer le script de fetch change ces fichiers.
- Le bloc `nextjs-agent-rules` d'`AGENTS.md` est régénéré par `next dev` : ne pas le modifier.
