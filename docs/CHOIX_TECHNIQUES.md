# CHOIX TECHNIQUES — options étudiées et décisions

Dernière mise à jour : 2026-12-14 (migration du responsive en Tailwind)

Ce fichier garde les choix techniques du projet : les options comparées, ce qui a été décidé, et pourquoi. Les décisions sont prises par Yann. Les tâches restent dans `docs/CURRENTS.md`, les notes de conversation dans `docs/MEMORY.md`, et les spécifications de chaque génération de code dans `AI_LOG.md` (voir la répartition dans `AGENTS.md`).

Chaque choix suit le même plan : contexte, options, décision, conséquences.

---

## 1. Source des données : API Hyrule Compendium au lieu du JSON local

**Date :** 2026-12-10 — **Statut :** décidé et codé le 2026-12-11 (`lib/api.ts`)

### Contexte
- Avant la migration, `lib/item.tsx` lisait `public/data/botw.json` et `totk.json` avec `fetch('/data/${game}.json')`, côté client, dans des `useEffect`.
- `script/fetch-items.mts` télécharge ces JSON depuis l'API et ajoute `game` et `slug` à chaque objet.
- Le devoir exige au moins 3 endpoints d'une même API exploités par l'application. Seul `/compendium/all` était utilisé, et par le script, pas par l'application.
- Yann voulait remplacer la lecture du JSON par un appel à l'API (retour en arrière possible, et historique « données simulées puis API réelle »).

### Décision
Passer à l'API, dans un commit séparé. L'ancien code **n'est pas mis en commentaire** (décision de Yann, 2026-12-11) : les fichiers qui ne servent plus (`lib/item.tsx`, `script/fetch-items.mts`) gardent leur code, avec un commentaire en haut qui explique pourquoi. `lib/item.tsx` a ensuite été supprimé le 2026-12-19 (décision de Yann), il reste lisible dans l'historique Git ; le code commenté de `script/fetch-items.mts` a aussi été retiré. L'historique « données simulées puis API réelle » se lit dans les commits.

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
- Les données sont lues par une fonction serveur dans `lib/` avec `'use cache'`. Elle est appelée depuis des composants serveur, plus depuis des `useEffect`.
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
- Conséquence : `entry` n'apporte rien à la fiche, donc il reste inutilisé. Le 3e endpoint exigé par le devoir vient des régions (voir ci-dessous).

**3e endpoint : les régions de BOTW** (décision de Yann, 2026-12-11).
- L'API a un second jeu d'endpoints, hors `compendium` : `GET /v3/regions/all` (15 régions) et `GET /v3/regions/{nom}` (200 pour `lanayru`). Chaque région a `name`, `shrines` et `dlc_shrines` (`name`, `puzzle`) et `settlements` (liste de noms). Vérifié le 2026-12-11.
- Choix : **une page à part**, sans lien avec les objets de l'encyclopédie. Adresse : `/botw-regions`. Contenu et comportement responsive : spécification dans `AI_LOG.md`, entrée 3.
- Pourquoi à part : les `common_locations` des objets (« Hyrule Field », « West Necluda ») ne portent pas les mêmes noms que les régions (`lanayru`, `central`…). Les relier demanderait une table de correspondance écrite à la main.
- Contenu réel (vérifié le 2026-12-11 sur les 15 régions) : seulement ces 4 champs, rien d'autre. Pas de description, d'image, de coordonnées ni de quêtes secondaires, et aucun lien avec les objets. `regions/{nom}` renvoie les mêmes champs que `regions/all`, pour une seule région : il n'apporte pas de données en plus.
  - `shrines` et `dlc_shrines` : des sanctuaires. Leur `puzzle` est le nom de l'épreuve ou de la quête du sanctuaire (`magnesis trial`, `twin memories`…), en anglais. Plusieurs régions n'ont aucun `dlc_shrines`.
  - `settlements` : 9 villages au total (`kakariko village`, `goron city`…), de simples noms sans détail ; 8 régions sur 15 n'en ont aucun.
  - Images de région : cartes de BOTW fournies par Yann (2026-12-14), dans `public/images/regions/{slug du nom de l'API}.webp` (WebP qualité 80, converti depuis les JPEG d'origine : 1,7 Mo → 1,0 Mo pour les 15 cartes). Ce sont des images du jeu, créditées à Nintendo sous la carte et dans les mentions légales. Agrandissement dans un `<dialog>` natif (`components/RegionMap.tsx`), carte toujours en paysage. Zoom écrit à la main avec les Pointer Events (`components/ZoomableImage.tsx`), sans bibliothèque et monté seulement quand la vue est ouverte : un même code pour le doigt et la souris (un clic agrandit à la souris, il faut toucher deux fois au doigt ; la molette zoome), image déplacée avec `transform` et bloquée à ses bords. Zoom maximum ×4 ; au-delà d'environ ×2 la carte (1200 × 600 px) devient floue sur grand écran.
- Limite : BOTW seulement. `regions/all?game=totk` renvoie une erreur 500 et le paramètre `game` est ignoré. La page doit donc dire qu'elle ne couvre que BOTW.
- Une page unique pour le moment (décision de Yann, 2026-12-14) : seul `regions/all` est utilisé, `regions/{nom}` n'ajoute pas de données.
- Seule la région choisie est écrite dans le HTML (2026-12-20) : EcoIndex comptait 986 éléments quand les 15 régions y étaient (une seule affichée, les autres `hidden`). Contrepartie : les 14 autres régions ne sont plus lisibles par les moteurs de recherche, ce qui sera repris avec le SEO d'une autre version.
- Sous 1280 px, le choix d'une région fait défiler jusqu'à ses informations et y déplace le focus clavier : sans cela, la touche Tab ramènerait à la liste.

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

| # | Endpoint | Paramètres | Où il sert | Cache |
|---|---|---|---|---|
| 3 | `/regions/all` | aucun | Page `/botw-regions`. Renvoie `{ data: [...] }`, sans ajout de `game` ni de `slug`. | `'use cache'` + `cacheLife('days')` |

Parcours :
- `/encyclopedia?game=botw` : appel #1.
- `/encyclopedia?game=botw&category=creatures` : appel #2.
- `/encyclopedia/botw/apple` : pas de nouvel appel. On cherche l'objet par son slug dans la liste du jeu en cache (#1). Les fiches sont pré-générées au build avec `generateStaticParams`.

Si l'API est en panne : message d'erreur (`error.tsx`), sans repli sur le JSON local. Une panne pendant `npm run build` fait échouer le build.

Non utilisé : `/compendium/entry/{nom ou id}`. `/regions/all` a son propre tableau ci-dessous.

Vérifié : les trois endpoints répondent en 200 (2026-12-10) ; le build passe avec l'API en marche ; une URL d'API cassée lève l'erreur côté serveur (essai en dev). Non testés : la panne de l'API pendant `npm run build`, et l'expiration du cache `days`. Les tests de l'interface sont dans `AI_LOG.md`, entrée 1.

**Écart constaté au codage (2026-12-11) :** la liste de l'encyclopédie lit `searchParams` (jeu et catégorie dans l'adresse), donc elle est rendue à la demande avec une coque statique, et non pré-générée au build. Seules les fiches (`generateStaticParams`, 898 pages) sont pré-générées. Une fiche inconnue affiche la 404 avec le code HTTP 200 (flux dû à `loading.tsx`).

---

## 4. Structure du code pour l'option B

**Date :** 2026-12-11 — **Statut :** validé par Yann et codé le 2026-12-11

Décisions :
- `app/encyclopedia/page.tsx` devient un composant **serveur** qui lit `game` et `category` dans l'adresse. La recherche par nom et la pagination vont dans un composant **client** (`components/EncyclopediaList.tsx`) qui reçoit la liste.
- Les sélecteurs de jeu et de catégorie deviennent des `<Link>` (navigation par l'adresse). Raison : le serveur ne voit pas l'état gardé dans le navigateur (`useState`), seule l'adresse lui parvient.
- Les appels API vivent dans `lib/api.ts` (nouveau), pas dans les composants. Le dossier a d'abord été nommé `data/`, puis renommé `lib/` le 2026-12-15 pour suivre le sujet.
- Types : `Item` et `ApiItem` ne changent pas, on ajoute seulement `Game` et `Category`.
- **Pas de code mis en commentaire** : le code devenu inutile dans un fichier utile est supprimé (le commit précédent le garde) ; un fichier entièrement inutile garde son code avec un commentaire en haut qui explique pourquoi.
- Sémantique : seulement deux corrections validées, `role="toolbar"` en `role="group"` sur les catégories (le rôle `toolbar` promet une navigation aux flèches que le code n'a pas) et `<h3>` en `<h2>` dans `ItemCard`.
- Message d'erreur (en anglais, comme le reste du site) : « Data is temporarily unavailable. Please try again later. »

## 5. Images : `next/image` (non retenu)

**Date :** 2026-12-15 — **Statut :** décidé par Yann : on garde les balises `<img>`. Aucun code modifié.

**Raison :** le site a beaucoup d'images, la limite de Vercel pourrait être vite atteinte, et des images qui ne s'affichent plus seraient un vrai problème.

### Choix et conséquences
- Aucun risque lié au quota d'images de Vercel (voir les limites ci-dessous) et pas de configuration en plus.
- Les images ne sont ni redimensionnées ni converties : les images d'objets restent en PNG. Aucun gain ou écart n'a été mesuré.
- `npm run lint` garde 6 avertissements `@next/next/no-img-element` (0 erreur).

### Contexte
- `npm run lint` signale 6 avertissements `@next/next/no-img-element` sur `components/ItemCard.tsx`, `components/navbar.tsx`, `components/RegionMap.tsx`, `components/ZoomableImage.tsx`, `app/encyclopedia/[game]/[slug]/page.tsx` et `app/not-found.tsx`. `next/image` redimensionne, convertit en format moderne, charge à la demande et réserve la place (pas de décalage de mise en page). Utile pour Lighthouse (LCP, CLS) et l'éco-conception (3 points du barème).
- Mesures du 2026-12-11 : les 898 images (botw + totk) viennent toutes de `https://api.hyrule-compendium.com` et sont toutes différentes. Sur 8 images prises dans les deux jeux et les 5 catégories : toutes en **PNG de 280 × 280 px**, de 67 à 140 Ko. Les 898 n'ont pas toutes été mesurées. Les URLs d'images n'ont pas d'extension (`/v3/compendium/entry/{nom}/image`).

### Options écartées
- **`next/image` avec une seule largeur par image** (proposé par l'IA) : environ 915 transformations au maximum par période de cache de 31 jours.
- **`next/image` avec `unoptimized`** : aucun quota consommé, mais aucun gain de poids.

### Limites Vercel, offre Hobby (pages officielles, consultées le 2026-12-11)
- 5 000 transformations d'image par mois, 300 000 lectures du cache d'images, 100 000 écritures du cache. Une transformation est comptée à chaque image, taille et format générés pour la première fois.
- Au-delà : les nouvelles images renvoient une erreur HTTP 402, bloquée environ 30 jours : images cassées, sans repli automatique.
- L'offre Hobby est réservée à un usage non commercial (un devoir convient). Sources : https://vercel.com/docs/image-optimization/limits-and-pricing et https://vercel.com/changelog/increased-hobby-usage-limits-for-image-optimization . Compte Vercel de Yann non vérifié (onglet Usage).

---

## 6. Responsive : tout ce qui dépend de la largeur en Tailwind

### Contexte
Le devoir impose un seul framework CSS. Une première étape a mis les colonnes en Tailwind en laissant le reste en `@media`, ce qui mélange deux façons de faire le responsive.

### Décision (2026-12-14, validée par Yann)
- Tout ce qui change avec la largeur d'écran est en Tailwind ; les fichiers de `styles/` gardent ce qui ne change pas (couleurs, lueurs, dégradés, animations).
- Seuils : `md` (768 px) et `xl` (1280 px). Le grand écran commence à `xl` et non à `lg` (1024 px), qui correspond encore à des tablettes.
- `prefers-reduced-motion` ne dépend pas de la largeur : il reste en CSS.
- Tailwind est importé dans `styles/global.css` **sans son reset** (`theme.css` et `utilities.css` seulement), pour ne pas changer le style du site.
- Option écartée : convertir tout le CSS en Tailwind (trop long avant le rendu, dégradés et coins lumineux illisibles en classes).

### Migrer un fichier
1. Les classes sans préfixe valent pour le mobile ; `md:` et `xl:` ajoutent les écarts, à l'inverse des `@media (width < …)` actuels.
2. Pour chaque propriété d'un `@media`, déplacer **aussi** sa valeur de base dans le JSX et la retirer du CSS. Un CSS écrit hors couche passe devant les utilitaires Tailwind : sans ce retrait, la classe ne s'applique pas. Avec ce retrait, aucune couche `@layer` n'est nécessaire.
3. Sans le reset, les marges par défaut du navigateur (`p`, `h2`, `ul`) restent : les écrire explicitement. Une bordure demande aussi `border-solid`.
4. Comparer les styles calculés avant et après à 320, 767, 768, 1279 et 1280 px, sur le site compilé.

### Constaté pendant la migration
- `font: inherit` sur les boutons et champs (`styles/global.css`) passait devant les classes de taille de texte : la règle est dans `@layer base`, et l'ordre `theme, base, utilities` est déclaré en tête du fichier.
- Quand une règle CSS précise doit garder la propriété (panneau « aucun résultat », lignes de la fiche), Tailwind donne la valeur à une variable (`md:[--row-pad:24px]`) et le CSS la lit.
- `max-md:` sert seulement quand il n'y a pas de valeur de base à écrire (masquer, pivoter, hériter).
- Les tailles qui suivent la largeur en continu (`clamp()`, `vw`) restent en CSS : ce ne sont pas des seuils.

Le CSS Tailwind du serveur de dev peut être périmé après un changement de classes : vider `.next` et relancer.

## 7. Styles communs : des classes dans `styles/shared.css`

- **Contexte** : le panneau, les titres, le badge « Coming soon » et les animations des runes étaient copiés dans plusieurs pages, et le CSS est le premier langage du dépôt.
- **Choix** : des classes CSS partagées, importées dans `app/layout.tsx` avant le CSS des pages, pour qu'une page puisse les ajuster. Des composants React auraient demandé de changer davantage le JSX.
- **Conséquence** : les petites différences restent dans le CSS de la page (`.home__soon-badge`, `.legal__label`, `.legal__panel`).

## 8. Polices : `next/font/google`

**Date :** 2026-12-14 — **Statut :** codé à la demande de Yann (correction d'un défaut)

- **Contexte** : les polices étaient chargées par un `@import` dans `styles/global.css`, absent du CSS compilé. Le site utilisait les polices de repli.
- **Choix** : `next/font/google` dans `app/layout.tsx` (Marcellus et Nunito Sans), exposées en variables CSS lues par `--font-display` et `--font-body`.
- **Conséquences** : les fichiers sont téléchargés au build et servis par le site, sans requête du navigateur vers Google, avec une police de repli ajustée par Next pour limiter le décalage. Le build a besoin d'accéder à Google Fonts. Vérifié le 2026-12-14 : les `@font-face` sont dans le CSS compilé.

## 9. Effets visuels : CSS d'abord, JavaScript seulement au déclenchement

**Date :** 2026-12-14 — **Statut :** codé, validé par Yann

- **Contexte** : rendre la navigation plus agréable et plus immersive, sans bibliothèque. Spécification et vérifications : `AI_LOG.md`, entrée 4.
- **Apparitions au chargement** (cartes, blocs des pages) : animations CSS avec un décalage par élément.
- **Révélation au défilement** (accueil) : `IntersectionObserver` dans `components/reveal.tsx`. L'option CSS seule (`animation-timeline: view()`) a été essayée puis écartée : elle ne fonctionnait pas chez Yann. Sans JavaScript, tout reste affiché.
- **Onde au clic** : un seul écouteur pour la page (`components/ripple.tsx`), pour ne pas modifier les boutons, dont certains sont rendus par le serveur.
- **Conséquence** : l'ouverture d'une fiche depuis une carte attend 0,3 s, le temps de voir l'onde (pas pour un clic vers un nouvel onglet).
- **Accessibilité** : avec les animations réduites, ni apparition, ni onde, ni délai.
- **Écarté** : le scan d'apparition de la fiche, retiré à la demande de Yann.

## 10. Retour de la fiche : recherche et page dans l'adresse

- **Contexte** : le bouton « Back » de la fiche renvoyait vers `/encyclopedia` sans retenir le jeu, la catégorie, la recherche ni la page. Le jeu et la catégorie étaient déjà dans l'adresse ; la recherche et la page étaient des `useState`.
- **Options** : (a) `router.replace` à chaque lettre : chaque changement d'adresse déclenche une requête serveur, car `page.tsx` lit `searchParams` ; (b) `window.history.replaceState` : adresse mise à jour sans requête ni rechargement (doc : `linking-and-navigating.md`) ; (c) lien « Back » recalculé avec un paramètre `from` sur la fiche : adresses de fiche alourdies.
- **Choix (Yann)** : (b), avec `router.back()` pour le bouton. Spécification : `AI_LOG.md`, entrée 5.
- **Conséquences** :
  - `q` et `page` sont lus par le serveur (`toQuery`, `toPage` dans `app/encyclopedia/page.tsx`) pour initialiser la liste. Un `page` invalide (`abc`, `0`) donne la page 404.
  - Changer de catégorie garde `q` et revient à la page 1 ; changer de jeu garde `q` et `page` (`buttonCategory.tsx` et `gameSelection.tsx` lisent l'adresse avec `useSearchParams`).
  - Une page trop grande (ex. changement de jeu) est ramenée à la dernière page par `redirect` côté serveur. Elle ne donne donc **pas** de 404, sinon le changement de jeu serait impossible.
  - Le bouton `BackButton` utilise `router.back()` seulement si la liste a été visitée dans l'onglet (`sessionStorage`), sinon il mène à `/encyclopedia`. Limite : un lien direct tapé dans un onglet qui a déjà visité la liste fait un `router.back()` vers la page précédente.
  - Le filtre par nom est dans `lib/search.ts`, partagé par le serveur et la liste.
  - Le serveur répond `200` même pour la 404 (la page est diffusée en flux) ; la page affichée est bien la 404, avec `noindex`.

## 11. Barre de recherche : texte de 17,8 px sur téléphone (zoom automatique de Safari)

- **Contexte** : sur iPhone, toucher la barre de recherche zoomait la page, qui restait agrandie et coupée à droite jusqu'à un pincement. Safari zoome quand le texte d'un champ fait moins de 16 px **à l'écran**. Or `html { zoom: 0.9 }` (`styles/global.css`) réduit tout le site : un champ à `text-[16px]` s'affichait à 14,4 px.
- **Options** : (a) `text-[17.8px]` sous 768 px (16 ÷ 0,9 ≈ 17,8) ; (b) retirer le zoom de 90 % sous 768 px, ce qui change l'apparence de tout le site sur téléphone ; (c) interdire le zoom avec `maximum-scale=1` dans le viewport, écarté car cela bloque le zoom volontaire (accessibilité).
- **Choix (Yann)** : (a). Dans `components/EncyclopediaList.tsx`, le champ passe de `text-[16px]` à `text-[17.8px]` ; à partir de 768 px, `md:text-[18px]` ne change pas.
- **Conséquence** : si la valeur du `zoom` de `html` change, ce 17,8 px est à recalculer (16 ÷ zoom).
- **Test** : validé par Yann (à rouvrir si le zoom revient sur iPhone).

## 12. Images : dimensions, chargement différé, taille dans les cartes

**Date :** 2026-12-19 — **Statut :** codé (commit `99dbf4e`). Lié à §5 (on garde les `<img>`).

### Décisions
- **`width={280} height={280}`** sur les images des cartes (`components/ItemCard.tsx`) et de la fiche (`app/encyclopedia/[game]/[slug]/page.tsx`). Valeur : les 8 images mesurées le 2026-12-11 font 280 × 280 px (§5). Le CSS fixe la taille affichée ; les attributs servent à réserver la place avant le chargement. `RegionMap` et `ZoomableImage` en avaient déjà.
- **Cartes : `loading="eager"` pour les 8 premières, `"lazy"` ensuite** (`index < 8`). Le seuil 8 couvre le premier écran (2 colonnes sur mobile, 4 sur grand écran) ; il n'a pas été mesuré.
- **Fiche : pas de `lazy`.** L'image est en haut de la page, donc c'est le plus gros élément affiché : le différer retarderait le LCP.
- **`min-height: 100svh`** ajouté après `100vh` sur `body` (`styles/global.css`), comme dans `Footer.css`.
- **Images de carte plus grandes** : marge intérieure de 16 % à 10 % au repos, de 12 % à 6 % au survol (`styles/ItemCard.css`).

### Résultat mesuré
- Lighthouse du 2026-12-19, après déploiement de ces changements (README §7) : le CLS de `/encyclopedia` sur mobile reste à **0,503**. Les dimensions manquantes n'étaient donc pas la cause, ou pas la seule.
- Pistes non vérifiées : remplacement du texte « Loading... » du `Suspense` par la grille, animation d'apparition des cartes, changement de police. Le CLS de 0,189 de `/` et `/botw-regions` sur mobile n'est pas expliqué non plus. Il faut la section « Diagnostics » de PageSpeed pour trouver l'élément qui bouge.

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
