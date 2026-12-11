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
Pas de prompt unique : le code est issu d'**échanges en plusieurs messages** avec l'IA (spécification, puis précisions et corrections de Yann au fil de la discussion). Les messages exacts n'ont pas été conservés (l'historique de la session n'est pas consultable).

### 3. Analyse du résultat

Décisions de Yann, justifiées dans `docs/CHOIX_TECHNIQUES.md` (sections indiquées).

| Élément proposé | Décision | Justification |
| --- | --- | --- |
| `data/api.ts` : appels `all` et `category`, `'use cache'` + `cacheLife('days')`, réponse typée, `game` et `slug` ajoutés | Conservé | Pas de back à héberger, cache pour la rapidité, données qui changent rarement (§2, §3). |
| Page de l'encyclopédie en composant serveur, recherche et pagination dans un composant client (`EncyclopediaList.tsx`) | Conservé | Le serveur ne voit que l'adresse : le jeu et la catégorie y sont, la pagination reste dans le navigateur (§2, §4). |
| Jeux et catégories en `<Link>` (`aria-current`), `role="toolbar"` devenu `group` | Conservé | `toolbar` promet une navigation aux flèches que le code n'a pas (§4). |
| Fiche en composant serveur (`generateStaticParams`, `find` par slug, `notFound()`) | Conservé | Pas d'appel en plus : l'objet est cherché dans la liste du jeu déjà en cache (§2). |
| `error.tsx` avec message en anglais | Conservé | Panne de l'API visible, sans repli sur le JSON (§2). |
| `<h3>` devenu `<h2>` dans `ItemCard` | Conservé | Correction de sémantique validée (§4). |
| Fichiers inutilisés gardés avec un commentaire en tête, sans code commenté | Conservé | Décision de Yann du 2026-12-11 (§1). |

Écarts connus : une fiche inconnue affiche la 404 avec le code HTTP 200 (le flux a déjà démarré quand `notFound()` s'exécute, avec Cache Components). Yann a choisi de ne pas le corriger : Next ajoute `noindex`, comportement documenté dans ses guides ; la liste est rendue à la demande car elle lit l'adresse (§3).

### 4. Vérification
- [ ] Testé à 320px, 768px, 1280px : non fait ici, volontairement (sera vu à l'entrée suivante, responsive)
- [x] Testé au clavier (Yann, 2026-12-11)
- [x] Testé avec agrandissement à 200 % (Yann, 2026-12-11)
- [x] `npm run build` sans erreur (907 pages, relancé le 2026-12-11)
- [x] Critères d'acceptation de la spécification : Yann a testé dans le navigateur et indique que tout est OK, sauf le responsive (2026-12-11)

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

## Entrée 3 : Page des régions de BOTW (3e endpoint de l'API)

> Entrée ouverte le 2026-12-11. **La spécification (section 1) est à rédiger par Yann avant tout code.** Rien n'est codé pour l'instant.
>
> Contexte (voir `docs/CHOIX_TECHNIQUES.md` §2) : l'API propose `GET /v3/regions/all` (15 régions de BOTW : sanctuaires, sanctuaires du DLC, villages) et `GET /v3/regions/{nom}`. Yann a validé une page à part, sans lien avec les objets de l'encyclopédie.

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
> (à remplir après la spécification)

### 3. Analyse du résultat
| Élément proposé | Décision (conservé / corrigé / rejeté) | Justification |
| --- | --- | --- |
|  |  |  |

### 4. Vérification
- [ ] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [ ] `npm run build` sans erreur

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
