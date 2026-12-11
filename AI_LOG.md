# AI_LOG — journal d'usage de l'IA générative

Projet : kokorok (devoir Responsive Web Design, rendu le 20 décembre 2026).

## Règles (rappel)

- Chaque usage significatif de l'IA (composant, mise en page, logique d'appel API, débogage non trivial) a une entrée.
- La **spécification est rédigée par moi avant le prompt**. Elle n'est jamais écrite après coup.
- Je décide de ce qui est conservé, corrigé ou rejeté, et je le justifie.
- Les vérifications cochées ont réellement été faites.
- Minimum : 3 entrées. Les simples questions de syntaxe ne sont pas journalisées.

## Entrées

## Entrée 1 : Passage du JSON local à l'API Hyrule Compendium

### 1. Spécification (rédigée avant le prompt)
- **Objectif** : remplacer la lecture du JSON par des appels API.
- **Comportement responsive** : géré par l'entrée 2 (grille Tailwind). Cette entrée ne change pas la mise en page.
- **Contraintes** (accessibilité, performance, sémantique, typage) :
  - Typage : garder les types que j'ai mis en place et les réutiliser.
  - Structure : garder la structure de mon code.
  - Sémantique : elle est déjà en place, ne pas y toucher. Deux exceptions : une balise mal choisie par rapport au contenu, ou un changement qui serait meilleur pour le référencement. Dans ces cas, Claude me propose ses modifications avant de les faire.
  - Performance : elle passe par la mise en cache. Je testerai les performances une fois le site en ligne.
  - Accessibilité : le site doit être navigable au clavier. En plus de l'attribut `alt` des images, déjà en place, corriger l'anomalie de la zone des catégories : elle a `role="toolbar"`, qui promet une navigation aux flèches que le code n'a pas. Le rôle devient `group`, comme pour la zone des jeux.
  - Fichiers qui ne sont plus utilisés : ne pas mettre leur code en commentaire. Ajouter en haut du fichier un commentaire qui explique pourquoi il n'est plus utilisé.
  - Code inutile dans un fichier qui reste utilisé : le supprimer, sans le mettre en commentaire.
  - Structure validée : la page de l'encyclopédie devient un composant serveur qui lit le jeu et la catégorie dans l'adresse. Les sélecteurs de jeu et de catégorie deviennent des liens. La recherche et la pagination restent côté navigateur, dans un composant client.
- **Hors périmètre** : le bouton « Retour » de la fiche, qui ramènerait au bon filtre, sera traité plus tard.
- **Fonctionnement voulu** :
  - Chaque catégorie fait un appel à l'API.
  - Le jeu et la catégorie suffisent dans l'adresse (pas la page de pagination).
  - Si l'API ne répond pas, le site affiche un message d'erreur. Le texte retenu est « Les données sont momentanément indisponibles. Veuillez réessayer plus tard. », écrit en anglais comme le reste du site : « Data is temporarily unavailable. Please try again later. »
  - Choix techniques déjà décidés (détail dans `docs/CHOIX_TECHNIQUES.md`) : pages générées au build avec cache `days`, message d'erreur si l'API est en panne, 2 endpoints (`all` et `category`).
- **Critères d'acceptation** :
  - Les items s'affichent en fonction des filtres appliqués.
  - Cliquer sur un item m'emmène sur ses détails.
  - Le message d'erreur s'affiche quand l'API est coupée.
  - Une catégorie ou un jeu inconnu dans l'adresse ne plante pas la page.
  - La fiche d'un slug inconnu renvoie la 404.
  - `npm run lint` et `npm run build` passent sans erreur.

### 2. Prompt
_À remplir par Yann (le message exact envoyé pour lancer le code)._

### 3. Analyse du résultat

**Résultat obtenu (relecture du code non commité, 2026-12-11)** : les données ne viennent plus du JSON local mais de l'API Hyrule Compendium, via `data/api.ts` (2 endpoints : `all` et `category`, avec cache `days`). Le jeu et la catégorie sont dans l'adresse (`/encyclopedia?game=…&category=…`) et sont changés par des liens. La recherche et la pagination restent dans le navigateur (`components/EncyclopediaList.tsx`). La fiche est un composant serveur pré-généré (`generateStaticParams`), avec `notFound()` si le jeu ou le slug est inconnu. En cas de panne de l'API, `app/encyclopedia/error.tsx` affiche le message prévu. 16 fichiers modifiés, 3 nouveaux (`data/api.ts`, `components/EncyclopediaList.tsx`, `app/encyclopedia/error.tsx`). Je n'ai pas relancé `lint` ni `build` pour cette relecture : les résultats cochés en section 4 datent de la session d'écriture.

Constats de la relecture, à connaître avant de décider :
- **Texte « Item catalog · N entries »** : il se trouvait avant le `<h1>` ; il est maintenant dans `EncyclopediaList`, donc **après** le `<h1>` et les boutons de catégorie, et il disparaît pendant le « Loading... ». Changement de place visible non demandé dans la spécification.
- **`nbItems`** reste à 20 par page (le passage à 12 appartient à l'entrée 2, annulée).
- **Lien « Back »** de la fiche : toujours `/encyclopedia` (hors périmètre, voir spécification).
- **Fichiers gardés mais inutilisés** : `data/item.tsx` et `script/fetch-items.mts` ont un commentaire en tête, sans code commenté, comme demandé.
- **Un seul changement de balise** : `<h3>` devenu `<h2>` dans `ItemCard` (la spécification demandait de proposer ce genre de changement avant : à valider par Yann).

**Les colonnes « Décision » et « Justification » sont à remplir par Yann.**

| Élément proposé | Décision (conservé / corrigé / rejeté) | Justification |
| --- | --- | --- |
| `data/api.ts` : `getItemsByGame` (`all`) et `getItemsByCategory` (`category`), `'use cache'` + `cacheLife('days')`, `response.ok` vérifié, réponse typée, ajout de `game` et `slug` | _à remplir_ | _à remplir_ |
| `app/encyclopedia/page.tsx` en composant serveur : lit `game` et `category` dans l'adresse, valeurs inconnues = défaut (`botw`, toutes les catégories), liste derrière un `<Suspense>` | _à remplir_ | _à remplir_ |
| `components/EncyclopediaList.tsx` (client) : recherche, pagination, grille ; remise à la page 1 par une `key` et le `onChange` (plus de `useEffect`) | _à remplir_ | _à remplir_ |
| Catégories et jeux en `<Link>` avec `aria-current="page"` ; `role="toolbar"` devenu `role="group"` | _à remplir_ | _à remplir_ |
| CSS adaptés aux liens (`data-category` au lieu de `value`, `aria-current` au lieu de `aria-pressed`, case à cocher du jeu retirée, `text-decoration: none`) | _à remplir_ | _à remplir_ |
| Fiche en composant serveur : `generateStaticParams` (deux jeux), `find` par slug, `notFound()` | _à remplir_ | _à remplir_ |
| `app/encyclopedia/error.tsx` avec le message en anglais et `role="alert"` | _à remplir_ | _à remplir_ |
| `<h3>` devenu `<h2>` dans `ItemCard` | _à remplir_ | _à remplir_ |
| Commentaires en haut de `data/item.tsx` et `script/fetch-items.mts` (fichiers non utilisés, code gardé) | _à remplir_ | _à remplir_ |

Points à connaître (faits constatés pendant la session) :
- **Liste non pré-générée** : elle lit `searchParams`, donc son contenu est rendu à la demande (la coque est statique). Seules les fiches sont pré-générées au build.
- **Fiche inconnue** : la page 404 s'affiche (avec `noindex`) mais le code HTTP reste 200, à cause du flux lié à `loading.tsx`.
- **Message d'erreur** : avec une URL d'API volontairement cassée (essai en dev, puis remise en place), l'erreur est bien levée côté serveur. L'affichage du message dans le navigateur n'a pas été vu.
- Dans cette version de Next, `error.tsx` reçoit `retry` (pas `reset`). Le composant écrit n'utilise aucune des deux props.

### 4. Vérification
À cocher par Yann, uniquement ce qui a été réellement testé :
- [ ] Testé à 320px, 768px, 1280px : non fait ici, volontairement. Le responsive est géré et testé dans l'entrée 2.
- [x] Testé au clavier (Tab fonctionne, constaté par Yann le 2026-12-11 ; éléments parcourus non détaillés)
- [ ] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur (relancé le 2026-12-11 pour la vérification : 907 pages)
- [x] `npm run lint` : 0 erreur, 3 avertissements `<img>` (hors périmètre de cette entrée ; relancé le 2026-12-11)

Vérifications propres à cette entrée (critères d'acceptation). Tests faits par l'agent avec `curl` sur `next start` (port 3100), **sans navigateur** ; les cases restent décochées tant que Yann n'a pas vu le résultat lui-même :
- [ ] Les items s'affichent en fonction des filtres. Yann a aussi constaté que l'adresse change quand on clique sur un jeu ou une catégorie (2026-12-11). Constat de l'agent : `?game=totk&category=monsters` ne marque que « monsters » et « totk » en `aria-current`, les liens des fiches pointent vers `/encyclopedia/totk/…`. Les compteurs affichés égalent le nombre d'objets renvoyés directement par l'API : botw 389/389, totk monsters 110/110, botw treasure 4/4. Une page affiche 20 cartes (4 sur la catégorie à 4 objets). Rendu visuel non vu.
- [ ] Cliquer sur un item mène à ses détails. Constat : `/encyclopedia/botw/horse` répond 200 avec `<h1>horse</h1>`. Le clic lui-même n'a pas été testé.
- [ ] Le message d'erreur s'affiche quand l'API est coupée. **Non retesté** dans cette vérification (l'erreur est levée côté serveur d'après un essai précédent ; l'affichage de `error.tsx` dans le navigateur n'a jamais été vu).
- [ ] Un jeu ou une catégorie inconnu dans l'adresse ne plante pas la page. Constat : `?game=zzz&category=nope` répond 200 et retombe sur « botw » et « All ».
- [ ] Un slug inconnu renvoie la 404. Constat : `/encyclopedia/totk/inconnu-xyz` et `/encyclopedia/zzz/horse` affichent la page 404 (avec `noindex` pour le premier) mais le code HTTP reste **200** : la page s'affiche bien, le code attendu pour un robot (404) n'est pas respecté.

**Bilan voulu / obtenu** : 4 critères sur 5 sont atteints d'après les tests serveur (filtres, fiche, valeurs inconnues, build et lint). Écarts : (1) code HTTP 200 au lieu de 404 sur une fiche inconnue ; (2) message d'erreur jamais vu à l'écran ; (3) clavier, responsive et zoom 200 % non testés.

## Entrée 2 : Grille d'objets de l'encyclopédie (responsive)

> **Statut (2026-12-11) : modifications ANNULÉES dans le code, à reprendre plus tard.** Yann a demandé de revenir à l'état du dernier commit (`styles/Encyclopedia.css`, `styles/global.css`, `app/encyclopedia/page.tsx`) tout en gardant ici de quoi les refaire sur un autre PC. Le détail exact des changements est dans la section « Code annulé » en bas de cette entrée. Rien de tout cela n'est actuellement dans le code : l'analyse, les problèmes et les vérifications ci-dessous décrivent ce qui avait été fait avant l'annulation.

### 1. Spécification (rédigée avant le prompt)
- **Objectif** : afficher les items sur chacun des trois types d'écran. Il y a 12 items par page, et le reste passe sur la pagination.
- **Comportement responsive** :
  - Petit écran : sur mobile, il y a 2 items maximum sur une ligne. En dessous de 768 px, il n'y a que 2 items.
  - Moyen écran : sur tablette, il y en a 3. À 768 px, on passe à 3 cards sur chaque ligne.
  - Grand écran : sur ordinateur, il y en a 4, à partir de 1024 px.
  - Justification des seuils : sur téléphone, 3 items sur une ligne donneraient des images petites, ainsi qu'une description petite. On reste donc sur 2 items par ligne. Sur tablette, on a plus d'espace, donc on passe à 3, et pareil sur ordinateur. Ce sont des seuils standards de Tailwind (768 px = `md`, 1024 px = `lg`), donc je les utilise.
- **Contraintes** (accessibilité, performance, sémantique, typage) :
  - Framework : utiliser Tailwind, avec les classes CSS adéquates.
  - Pagination : chaque page affiche 12 items. Le système de pagination est déjà mis en place, je mets juste des < et >. Quand on change de jeu ou de catégorie, on revient à la page 1.
  - Accessibilité : la grille et la pagination doivent être navigables au clavier.
  - Performance, sémantique, typage, page dans l'URL : _à écrire par Yann_
- **Critères d'acceptation** :
  - Il n'y a aucun scroll horizontal.
  - Sur la dernière page de pagination, s'il reste moins de 12 items, elle affiche les derniers restants.
  - Quand on appuie sur un item puis sur retour, on retourne sur la catégorie sélectionnée, le bon jeu et la bonne page. Yann dit que c'est peut-être un autre élément que l'actuel : à trancher, même entrée ou entrée séparée.
  - Autres critères : _à écrire par Yann_

### 2. Prompt
> La spécification ci-dessus, donnée en plusieurs messages (seuils, 12 items par page, retour à la page 1, clavier), puis la consigne : « Tu utiliseras le framework tailwind en utilisant les classes css adéquat ».

_Yann : si tu as un prompt exact à coller à la place, remplace ce bloc._

### 3. Analyse du résultat
**Les colonnes « Décision » et « Justification » sont à remplir par Yann.**

| Élément proposé | Décision (conservé / corrigé / rejeté) | Justification |
| --- | --- | --- |
| `nbItems` passé de 20 à 12 dans `app/encyclopedia/page.tsx` | _à remplir_ | _à remplir_ |
| Classes Tailwind sur la grille : `grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4` + `gap-*` | _à remplir_ | _à remplir_ |
| Suppression de la grille CSS d'origine (5/4/3/2 colonnes, seuils 1100/860/420 px) dans `styles/Encyclopedia.css`, pour éviter qu'elle écrase Tailwind | _à remplir_ | _à remplir_ |
| Import de Tailwind dans `styles/global.css` (thème + utilitaires, sans preflight) | _à remplir_ | _à remplir_ |

Problèmes rencontrés pendant la session (faits constatés) :
- **1ʳᵉ version non fonctionnelle** : Tailwind n'était chargé nulle part (`@import "tailwindcss"` dans `app/globals.css`, jamais importé) et j'avais retiré `display: grid` du CSS. Résultat : un item par ligne. C'est Yann qui l'a constaté. Corrigé par l'import dans `styles/global.css`.
- **Cache du serveur de dev** : après la correction, le serveur `next dev` servait un CSS Tailwind périmé (sans `md:` ni `lg:`), donc toujours 2 colonnes. Résolu après vidage du cache `.next` et redémarrage (Yann a confirmé que tout fonctionnait ensuite).

### 4. Vérification
À cocher par Yann, uniquement ce qui a été réellement testé :
- [ ] Testé à 320px, 768px, 1280px (et 1023/1024px pour le seuil)
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur (lancé le 2026-12-09 après la mise en place de Tailwind)

Vérifications propres à cette entrée (critères d'acceptation) :
- [ ] Aucun scroll horizontal (penser à désactiver `overflow-x: hidden` du `body` pour ce test)
- [ ] Dernière page : affiche les items restants

Après la correction, Yann a constaté que tout fonctionne, sans détailler les tests effectués : à préciser ci-dessus.

### 5. Code annulé (à rejouer pour reprendre)

Trois fichiers modifiés, tous remis à l'état du dernier commit le 2026-12-11.

**`app/encyclopedia/page.tsx`**
```diff
-  const nbItems = 20;
+  const nbItems = 12;
...
-      <div className="encyclopedia__grid">
+      <div className="encyclopedia__grid grid grid-cols-2 gap-x-2.5 gap-y-3.5 md:grid-cols-3 md:gap-3.5 lg:grid-cols-4 lg:gap-5">
```

**`styles/global.css`** : ajouter après le `@import url(...)` des polices (Tailwind sans preflight, sinon son reset change le style de tout le site ; `app/globals.css` n'est importé nulle part, donc Tailwind n'était pas chargé avant) :
```css
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/utilities.css' layer(utilities);
```

**`styles/Encyclopedia.css`** : retirer la grille d'origine pour qu'elle n'écrase pas Tailwind.
- `.encyclopedia__grid` : ne garder que `grid-area: grid;` (supprimer `display: grid`, `grid-template-columns: repeat(5, ...)`, `gap: 20px`).
- Supprimer le bloc `@media (max-width: 1100px)` (4 colonnes, gap 16px).
- Dans `@media (max-width: 860px)` : supprimer la règle `.encyclopedia__grid` (3 colonnes, gap 14px), garder `.encyclopedia { padding: 0 24px 64px; }`.
- Dans le bloc mobile : supprimer `.encyclopedia__grid { gap: 10px; row-gap: 14px; }`.
- Supprimer le bloc `@media (max-width: 420px)` (2 colonnes).

Pour reprendre : appliquer ces changements, puis `npm run build`, puis vider `.next` et relancer `next dev` (le serveur de dev avait servi un CSS Tailwind périmé), puis faire les tests de la section 4.

<!-- Copier le modèle ci-dessous pour chaque nouvelle entrée, en le remplissant avec tes propres mots.

## Entrée N : [composant / fonctionnalité]

### 1. Spécification (rédigée avant le prompt)
- **Objectif** :
- **Comportement responsive** :
  - Petit écran :
  - Moyen écran :
  - Grand écran :
  - Justification des seuils :
- **Contraintes** (accessibilité, performance, sémantique, typage) :
- **Critères d'acceptation** :

### 2. Prompt
> (copie du prompt)

### 3. Analyse du résultat
| Élément proposé | Décision (conservé / corrigé / rejeté) | Justification |
| --- | --- | --- |
|  |  |  |

### 4. Vérification
- [ ] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [ ] `npm run build` sans erreur

-->
