# CHOIX TECHNIQUES — options étudiées et décisions

Dernière mise à jour : 2026-12-11 (nettoyage des doublons)

Ce fichier garde les choix techniques du projet : les options comparées, ce qui a été décidé, et pourquoi. Les décisions sont prises par Yann. Les tâches restent dans `docs/CURRENTS.md`, les notes de conversation dans `docs/MEMORY.md`, et les spécifications de chaque génération de code dans `AI_LOG.md` (voir la répartition dans `AGENTS.md`).

Chaque choix suit le même plan : contexte, options, décision, conséquences.

---

## 1. Source des données : API Hyrule Compendium au lieu du JSON local

**Date :** 2026-12-10 — **Statut :** décidé et codé le 2026-12-11 (`data/api.ts`)

### Contexte
- Avant la migration, `data/item.tsx` lisait `public/data/botw.json` et `totk.json` avec `fetch('/data/${game}.json')`, côté client, dans des `useEffect`.
- `script/fetch-items.mts` télécharge ces JSON depuis l'API et ajoute `game` et `slug` à chaque objet.
- Le devoir exige au moins 3 endpoints d'une même API exploités par l'application. Seul `/compendium/all` était utilisé, et par le script, pas par l'application.
- Yann voulait remplacer la lecture du JSON par un appel à l'API (retour en arrière possible, et historique « données simulées puis API réelle »).

### Décision
Passer à l'API, dans un commit séparé. L'ancien code **n'est pas mis en commentaire** (décision de Yann, 2026-12-11) : les fichiers qui ne servent plus (`data/item.tsx`, `script/fetch-items.mts`) gardent leur code, avec un commentaire en haut qui explique pourquoi. L'historique « données simulées puis API réelle » se lit dans les commits.

---

## 2. Où et quand appeler l'API : pages générées au build (option B)

**Date :** 2026-12-10 — **Statut :** décidé

### Contexte
- Yann veut **éviter d'avoir un back** : aucun serveur à écrire, héberger ou surveiller.
- Le projet a `cacheComponents: true` dans `next.config.ts`. Le modèle de cache est donc celui de Next 16 avec Cache Components (`'use cache'`, `cacheLife`, `cacheTag`). Les anciennes options (`fetch` avec `cache: 'force-cache'`, `export const revalidate`, `export const dynamic`) sont l'ancien modèle et ne s'appliquent pas ici.
- Vérifié le 2026-12-10 : l'API répond avec `Access-Control-Allow-Origin` égal à l'origine envoyée (origine de test inventée), donc elle semble accepter les appels depuis un navigateur. `/compendium/all?game=botw` pèse environ 178 Ko. Il n'y a pas de clé d'API.

### Options comparées

| Option | Principe | Avantages | Inconvénients |
|---|---|---|---|
| **A. Appel côté client** | `fetch` dans un composant `'use client'` (comme aujourd'hui avec le JSON, en changeant l'URL). | Le plus simple. Aucun code serveur. | 178 Ko téléchargés à chaque visite, aucun cache, site vide si l'API tombe, SEO faible. Le barème note la logique serveur/client et le cache. |
| **B. Pages générées au build** | Fonction de données avec `'use cache'` et `cacheLife`, appelée par des pages rendues au build (`generateStaticParams` pour les fiches). | Aucun serveur à faire tourner : Vercel sert des fichiers statiques. Rapide, bon pour le SEO, couvre « cache » et « serveur/client » du barème. | Données figées au moment du build (redéployer pour rafraîchir). Si l'API est en panne pendant le build, le build échoue. |
| **C. Garder le JSON local** | État actuel. | Aucun risque. | Ne remplit pas « 3 endpoints d'une même API exploités ». |

Remarque : l'option B n'est pas un back. Le code serveur ne tourne qu'au build, il n'y a rien à héberger.

### Décision
**Option B.**

### Conséquences
- Les données sont lues par une fonction serveur dans `data/` avec `'use cache'`. Elle est appelée depuis des composants serveur, plus depuis des `useEffect`.
- La fiche `app/encyclopedia/[game]/[slug]/page.tsx` devient un composant serveur avec `generateStaticParams` (cela remplace le `'use client'` + `useEffect` actuel et règle aussi un point de `docs/CURRENTS.md`).
- Les données ne se rafraîchissent qu'au prochain déploiement. C'est acceptable : le compendium change très rarement.
- Il faudra typer la réponse (`{ data: ApiItem[] }`), ce qui règle l'exigence « réponses d'API typées ».

### Décisions complémentaires (2026-12-10)

**Durée du cache : `cacheLife('days')`.**
- Le compendium change très rarement : revalidation au bout d'un jour, expiration au bout d'une semaine. C'est suffisant.
- Alternatives écartées : `hours` (inutilement fréquent), `weeks` ou `max` (trop long si l'API corrige une donnée).

**Panne de l'API : afficher un message d'erreur** (pas de repli sur le JSON local).
- Alternative écartée : repli sur `public/data/*.json`. Elle masquerait la panne, obligerait à garder des données périmées dans le dépôt, et ne montrerait pas la gestion d'erreur que le barème valorise.
- À implémenter : un `error.tsx` (point valorisé du devoir, absent aujourd'hui), et une erreur claire quand la réponse n'est pas `ok`.
- Point à surveiller : si l'API est en panne pendant `npm run build`, le build échoue (voir « Conséquences »). Pas de repli prévu.

**Endpoints utilisés : 2** (base `https://api.hyrule-compendium.com/v3`) :

| Usage dans le site | Endpoint | Vérifié le 2026-12-10 |
|---|---|---|
| Tous les objets d'un jeu | `/compendium/all?game=botw\|totk` | 200, environ 178 Ko (botw) |
| Objets d'une catégorie d'un jeu | `/compendium/category/{catégorie}?game=...` | 200 pour `creatures` (botw, 41 Ko) et `monsters` (totk, 60 Ko) |

Les deux renvoient `{ data: [...] }`. Les 5 catégories sont identiques dans les deux jeux : `creatures`, `equipment`, `materials`, `monsters`, `treasure`.

**Endpoint `entry` (détail d'un objet) : non utilisé pour l'instant.**
- Il renvoie les mêmes données que la liste, donc un appel en plus n'apporterait rien à la fiche.
- Il n'accepte pas notre slug : `entry/hylian-shroom` donne 404, `entry/hylian%20shroom` donne 200, `entry/165` (id) donne 200. `slugify` perd de l'information (tirets, apostrophes, `+`), donc on ne peut pas reconstruire le nom depuis le slug.
- Conséquence assumée : **l'exigence « au moins 3 endpoints d'une même API » du devoir n'est pas remplie** avec 2 endpoints. Décision de Yann (2026-12-10) : on reste à 2, et on cherchera un troisième plus tard (par exemple `entry` avec un vrai usage, si on en trouve un). Aucun autre endpoint public n'a été trouvé (`/v3/`, `/compendium/master`, `/compendium/category` sans nom donnent 404), sans documentation officielle consultée.

**Retrouver un objet depuis l'URL `/encyclopedia/[game]/[slug]`.**
- Le jeu vient de l'URL. Il est nécessaire : 274 slugs existent dans les deux jeux.
- Dans un même jeu, le slug est unique (vérifié sur les JSON actuels : 389 objets en BOTW, 509 en TOTK, aucun doublon).
- Choix : la fiche cherche l'objet par `find` sur la liste du jeu (`all`), en cache. Pas d'appel supplémentaire.
- Alternative écartée : `entry/{id}` en passant par la liste pour retrouver l'id. Plus d'appels pour les mêmes données.

À surveiller : si un nouveau nom d'objet donnait le même slug dans un même jeu (l'API changeant), le `find` renverrait le premier.

**Filtre par catégorie : un appel `category` par catégorie** (décision de Yann, 2026-12-10).
- Alternative écartée : charger `all` et filtrer dans le navigateur.
- La recherche par nom (champ de texte) reste un filtre côté navigateur sur la liste reçue : elle n'appelle pas l'API.
- Conséquence : le serveur doit connaître le jeu et la catégorie choisis, donc ils vont **dans l'adresse** : `/encyclopedia?game=botw&category=creatures`. Un état gardé seulement dans le navigateur (`useState`) ne suffit plus.
- **La pagination (page 2, 3…) reste dans le navigateur**, pas dans l'adresse (décision de Yann : jeu et catégorie suffisent). Le bouton « Retour » depuis une fiche pourra donc ramener au bon jeu et à la bonne catégorie, mais pas à la bonne page.
- Les entrées de `category` sont mises en cache par couple (jeu, catégorie), car les arguments font partie de la clé.
- Quand aucune catégorie n'est choisie (toutes les catégories), on utilise `all`.

---

## 3. Récapitulatif des appels API

**Date :** 2026-12-10 — **Statut :** décidé et codé le 2026-12-11

Base : `https://api.hyrule-compendium.com/v3`

| # | Endpoint | Paramètres | Où il sert | Cache |
|---|---|---|---|---|
| 1 | `/compendium/all` | `game=botw` ou `totk` | Liste de l'encyclopédie quand aucune catégorie n'est choisie. Sert aussi à retrouver un objet par son slug dans la fiche. | `'use cache'` + `cacheLife('days')`, une entrée par jeu |
| 2 | `/compendium/category/{catégorie}` | `game=botw` ou `totk`. Catégories : `creatures`, `equipment`, `materials`, `monsters`, `treasure` | Liste de l'encyclopédie quand une catégorie est choisie. | `'use cache'` + `cacheLife('days')`, une entrée par couple (jeu, catégorie) |

Les deux renvoient `{ data: [...] }`. À chaque réponse, on ajoute `game` et `slug` (via `slugify`) à chaque objet, comme le faisait `script/fetch-items.mts`.

Parcours :
- `/encyclopedia?game=botw` : appel #1.
- `/encyclopedia?game=botw&category=creatures` : appel #2.
- `/encyclopedia/botw/apple` : pas de nouvel appel. On cherche l'objet par son slug dans la liste du jeu en cache (#1). Les fiches sont pré-générées au build avec `generateStaticParams`.

Si l'API est en panne : message d'erreur (`error.tsx`), sans repli sur le JSON local. Une panne pendant `npm run build` fait échouer le build.

Non utilisé : `/compendium/entry/{nom ou id}`. L'exigence « 3 endpoints » du devoir reste donc non remplie (décision de Yann, à revoir plus tard).

Vérifié : les trois endpoints répondent en 200 (2026-12-10) ; le build passe avec l'API en marche ; une URL d'API cassée lève l'erreur côté serveur (essai en dev). Non testés : la panne de l'API pendant `npm run build`, et l'expiration du cache `days`. Les tests de l'interface sont dans `AI_LOG.md`, entrée 1.

**Écart constaté au codage (2026-12-11) :** la liste de l'encyclopédie lit `searchParams` (jeu et catégorie dans l'adresse), donc elle est rendue à la demande avec une coque statique, et non pré-générée au build. Seules les fiches (`generateStaticParams`, 898 pages) sont pré-générées. Une fiche inconnue affiche la 404 avec le code HTTP 200 (flux dû à `loading.tsx`).

---

## 4. Structure du code pour l'option B

**Date :** 2026-12-11 — **Statut :** validé par Yann et codé le 2026-12-11

Décisions :
- `app/encyclopedia/page.tsx` devient un composant **serveur** qui lit `game` et `category` dans l'adresse. La recherche par nom et la pagination vont dans un composant **client** (`components/EncyclopediaList.tsx`) qui reçoit la liste.
- Les sélecteurs de jeu et de catégorie deviennent des `<Link>` (navigation par l'adresse). Raison : le serveur ne voit pas l'état gardé dans le navigateur (`useState`), seule l'adresse lui parvient.
- Les appels API vivent dans `data/api.ts` (nouveau), pas dans les composants. Le dossier `data/` est gardé (le sujet parle de `lib/`, voir `docs/CURRENTS.md`).
- Types : `Item` et `ApiItem` ne changent pas, on ajoute seulement `Game` et `Category`.
- **Pas de code mis en commentaire** : le code devenu inutile dans un fichier utile est supprimé (le commit précédent le garde) ; un fichier entièrement inutile garde son code avec un commentaire en haut qui explique pourquoi.
- Sémantique : seulement deux corrections validées, `role="toolbar"` en `role="group"` sur les catégories (le rôle `toolbar` promet une navigation aux flèches que le code n'a pas) et `<h3>` en `<h2>` dans `ItemCard`.
- Message d'erreur (en anglais, comme le reste du site) : « Data is temporarily unavailable. Please try again later. »

## 5. Images : `next/image` (en réserve)

**Date :** 2026-12-11 — **Statut :** non décidé (Yann : « on verra si je l'ajoute »). Rien n'est codé. Hors du plan API : ce serait une entrée `AI_LOG.md` à part (la 3e).

### Contexte
- `npm run lint` signale 3 avertissements `@next/next/no-img-element` sur `components/ItemCard.tsx`, `app/encyclopedia/[game]/[slug]/page.tsx` et `app/not-found.tsx`. `next/image` redimensionne, convertit en format moderne, charge à la demande et réserve la place (pas de décalage de mise en page). Utile pour Lighthouse (LCP, CLS) et l'éco-conception (3 points du barème).
- Mesures du 2026-12-11 : les 898 images (botw + totk) viennent toutes de `https://api.hyrule-compendium.com` et sont toutes différentes. Sur 8 images prises dans les deux jeux et les 5 catégories : toutes en **PNG de 280 × 280 px**, de 67 à 140 Ko. Les 898 n'ont pas toutes été mesurées. Les URLs d'images n'ont pas d'extension (`/v3/compendium/entry/{nom}/image`).

### Proposition (non validée)
- `width={280}` et `height={280}` (taille d'origine). Le CSS reste maître de la taille affichée (`styles/ItemCard.css` lignes 57-60, `styles/ItemDetail.css` lignes 57 et 116-119).
- `sizes` à régler selon la vraie grille, donc après l'entrée 2. `priority` sur l'image de la fiche, pas sur la grille. L'image de `not-found.tsx` (`alt=""`, décorative) est à regarder.
- À faire : déclarer l'hôte dans `next.config.ts` (`images.remotePatterns`) ; limiter formats et largeurs (`images.formats`, `deviceSizes`, `imageSizes`) ; remplacer les 3 `<img>` ; mesurer le gain avec Lighthouse une fois en ligne (aucun gain mesuré à ce jour).

### Limites Vercel, offre Hobby (pages officielles, consultées le 2026-12-11)
- 5 000 transformations d'image par mois, 300 000 lectures du cache d'images, 100 000 écritures du cache. Une transformation est comptée à chaque image, taille et format générés pour la première fois.
- Au-delà : les nouvelles images renvoient une erreur HTTP 402, bloquée environ 30 jours : images cassées, sans repli automatique.
- L'offre Hobby est réservée à un usage non commercial (un devoir convient). Sources : https://vercel.com/docs/image-optimization/limits-and-pricing et https://vercel.com/changelog/increased-hobby-usage-limits-for-image-optimization . Compte Vercel de Yann non vérifié (onglet Usage).
- Risque : environ 898 transformations si chaque image n'est demandée que dans une taille et un format ; plus si Next génère plusieurs largeurs et formats. Les robots d'indexation peuvent en déclencher d'autres.

---

## Annexe — options de cache de Next 16 avec Cache Components

Source : `node_modules/next/dist/docs/app/getting-started/caching.md` et `functions/cacheLife.md`.

| Mécanisme | Rôle |
|---|---|
| `'use cache'` sur une fonction | Met en cache le résultat. Les arguments font partie de la clé : `game` différent = entrée différente. |
| `'use cache'` sur un composant, une page, ou en tête de fichier | Met en cache le rendu. |
| `<Suspense>` sans `'use cache'` | Pas de cache : données chargées à chaque requête, avec un `fallback`. Sans `'use cache'`, Next exige un `<Suspense>` autour du `fetch`. |
| `cacheLife('profil')` | Durée de vie du cache. À mettre avec chaque `'use cache'` (sans lui, le profil `default` s'applique). |
| `cacheTag('nom')` + `revalidateTag` | Invalidation à la demande. Inutile ici : personne ne modifie les données. |
| `'use cache: remote'` | Cache durable partagé entre instances. Rentable seulement avec un fort taux de réussite. |
| `'use cache: private'` | Cache dans le navigateur, pour les données liées aux cookies ou en-têtes. Non concerné. |
| `generateStaticParams` | Pré-génère au build les URL dynamiques listées. Les autres URL sont servies puis complétées en arrière-plan (ISR). |

Profils de `cacheLife` :

| Profil | Frais côté client | Revalidation | Expire |
|---|---|---|---|
| `default` | 5 min | 15 min | jamais |
| `seconds` | 30 s | 1 s | 1 min |
| `minutes` | 5 min | 1 min | 1 h |
| `hours` | 5 min | 1 h | 1 jour |
| `days` | 5 min | 1 jour | 1 semaine |
| `weeks` | 5 min | 1 semaine | 30 jours |
| `max` | 5 min | 30 jours | 1 an |

Où le cache est stocké : par défaut en mémoire, par instance (éphémère en serverless). Il est vidé à chaque nouveau déploiement. Les pages pré-rendues au build sont stockées comme fichiers statiques sur la plateforme.
