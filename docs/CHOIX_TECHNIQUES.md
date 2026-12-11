# CHOIX TECHNIQUES — options étudiées et décisions

Dernière mise à jour : 2026-12-11

Ce fichier garde les choix techniques du projet : les options comparées, ce qui a été décidé, et pourquoi. Les décisions sont prises par Yann. Les tâches restent dans `docs/CURRENTS.md`, les notes de conversation dans `docs/MEMORY.md`, et les spécifications de chaque génération de code dans `AI_LOG.md`.

Chaque choix suit le même plan : contexte, options, décision, conséquences.

---

## 1. Source des données : API Hyrule Compendium au lieu du JSON local

**Date :** 2026-12-10 — **Statut :** décidé et codé le 2026-12-11 (`data/api.ts`)

### Contexte
- Aujourd'hui, `data/item.tsx` lit `public/data/botw.json` et `totk.json` avec `fetch('/data/${game}.json')`, côté client, dans des `useEffect`.
- `script/fetch-items.mts` télécharge ces JSON depuis `https://api.hyrule-compendium.com/v3/compendium/all?game=botw|totk` et ajoute `game` et `slug` à chaque objet.
- Le devoir exige au moins 3 endpoints d'une même API exploités par l'application. Seul `/compendium/all` est utilisé, et par le script, pas par l'application.
- Yann veut remplacer la lecture du JSON par un appel à l'API, en gardant l'ancien code en commentaire (retour en arrière possible, et historique « données simulées puis API réelle »).

### Décision
Passer à l'API, dans un commit séparé.

Mise à jour du 2026-12-11 : l'ancien code **n'est pas mis en commentaire** (décision de Yann). Les fichiers qui ne servent plus gardent leur code, avec un commentaire en haut qui explique pourquoi ils ne sont plus utilisés. L'historique « données simulées puis API réelle » se lit alors dans les commits.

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
- La fonction qui ajoute `game` et `slug` doit être partagée avec `script/fetch-items.mts` (ou le script abandonné) pour que les deux ne divergent pas.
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

Points à vérifier au moment de coder :
- Si un nouveau nom d'objet donnait le même slug dans un même jeu (l'API changeant), le `find` renverrait le premier : à surveiller si les données changent.
- Les réponses de `all` et `category` n'ont pas `game` ni `slug` : les ajouter comme le fait aujourd'hui le script.

**Filtre par catégorie : un appel `category` par catégorie** (décision de Yann, 2026-12-10).
- Alternative écartée : charger `all` et filtrer dans le navigateur.
- La recherche par nom (champ de texte) reste un filtre côté navigateur sur la liste reçue : elle n'appelle pas l'API.
- Conséquence : le serveur doit connaître le jeu et la catégorie choisis, donc ils vont **dans l'adresse** : `/encyclopedia?game=botw&category=creatures`. Un état gardé seulement dans le navigateur (`useState`) ne suffit plus.
- **La pagination (page 2, 3…) reste dans le navigateur**, pas dans l'adresse (décision de Yann : jeu et catégorie suffisent). Le bouton « Retour » depuis une fiche pourra donc ramener au bon jeu et à la bonne catégorie, mais pas à la bonne page.
- Les entrées de `category` sont mises en cache par couple (jeu, catégorie), car les arguments font partie de la clé.
- Quand aucune catégorie n'est choisie (toutes les catégories), on utilise `all`.

### Reste à décider (à écrire dans la spécification de `AI_LOG.md`)
- **Comportement de l'interface** : petit / moyen / grand écran avec seuils justifiés (y compris chargement et erreur), accessibilité, performance, typage, critères d'acceptation. C'est le rôle de la spécification de Yann.

---

## 3. Récapitulatif des appels API

**Date :** 2026-12-10 — **Statut :** décidé et codé le 2026-12-11

Base : `https://api.hyrule-compendium.com/v3`

| # | Endpoint | Paramètres | Où il sert | Cache |
|---|---|---|---|---|
| 1 | `/compendium/all` | `game=botw` ou `totk` | Liste de l'encyclopédie quand aucune catégorie n'est choisie. Sert aussi à retrouver un objet par son slug dans la fiche. | `'use cache'` + `cacheLife('days')`, une entrée par jeu |
| 2 | `/compendium/category/{catégorie}` | `game=botw` ou `totk`. Catégories : `creatures`, `equipment`, `materials`, `monsters`, `treasure` | Liste de l'encyclopédie quand une catégorie est choisie. | `'use cache'` + `cacheLife('days')`, une entrée par couple (jeu, catégorie) |

Les deux renvoient `{ data: [...] }`. À chaque réponse, on ajoute `game` et `slug` (via `slugify`) à chaque objet, comme le fait aujourd'hui `script/fetch-items.mts`.

Parcours :
- `/encyclopedia?game=botw` : appel #1.
- `/encyclopedia?game=botw&category=creatures` : appel #2.
- `/encyclopedia/botw/apple` : pas de nouvel appel. On cherche l'objet par son slug dans la liste du jeu en cache (#1). Les fiches sont pré-générées au build avec `generateStaticParams`.

Si l'API est en panne : message d'erreur (`error.tsx`), sans repli sur le JSON local. Une panne pendant `npm run build` fait échouer le build.

Non utilisé : `/compendium/entry/{nom ou id}`. L'exigence « 3 endpoints » du devoir reste donc non remplie (décision de Yann, à revoir plus tard).

Testé le 2026-12-10 : les trois endpoints répondent en 200. Après le code (2026-12-11) : le build passe avec l'API en marche ; une URL d'API cassée lève bien l'erreur côté serveur (essai en dev). Non testés : la panne de l'API pendant `npm run build`, et l'expiration du cache `days`.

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

**Date :** 2026-12-11 — **Statut :** non décidé, Yann verra plus tard

Les `<img>` produisent 3 avertissements de lint. Le passage à `next/image` est possible mais pas inclus dans l'API. Les mesures (280 × 280 px, PNG, 898 images), la proposition de dimensions et les limites Vercel Hobby sont dans `docs/CURRENTS.md`, section « En réserve ».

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
