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
- **Hors périmètre** : le bouton « Retour » de la fiche, qui ramènerait au bon filtre : traité dans l'entrée 5.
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

> **Statut (2026-12-14) : codé, testé et validé.** Le critère sur le retour depuis une fiche est traité dans l'entrée 5.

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
  - Performance, sémantique, typage, page dans l'URL : non précisés avant le code.
- **Mise à jour de la spécification (2026-12-11, dite par Yann, citée telle quelle)** :
  - « sous 768 px : tous ce qui est dans et about accueil bascule sur une seule colonne. Pareil entre 768 et 1280. Et au dessus de 1280 tu gardes la version qui est sur le site actuellement. »
  - « pour la page encyclopédie […] tu passeras juste à 4 à partir de 1280 et pas 1024 » (remplace le seuil de 1024 px écrit plus haut pour la grille).
  - « favorise tailwind au css actuel. »
  - « pour la navbar, on garde les petits carrés pour la navbar, pour le footer tout sur une seul colonne en dessous de 1280 comme pour la fiche détaillé et mentions légales. »
  - « sur mobile il faudrait mettre les noms des pages en dessous des bouton dans la navbar » (seuil retenu au départ : moins de 768 px, corrigé ensuite, voir ci-dessous).
  - 404, performance, sémantique, autres critères d'acceptation : non précisés avant le code.
- **Correction demandée après les tests (2026-12-13, reformulée à ma demande)** : sous 1280 px, les noms des pages doivent rester affichés dans la navbar. Sans cela, sur tablette, où le survol n'existe pas, on ne peut jamais les voir.
- **Mise à jour de la spécification (2026-12-14, reformulée)** : boutons de la navbar et des catégories grands à partir de 768 px, réduits en dessous.
- **Critères d'acceptation** :
  - Il n'y a aucun scroll horizontal.
  - Sur la dernière page de pagination, s'il reste moins de 12 items, elle affiche les derniers restants.
  - Quand on appuie sur un item puis sur retour, on retourne sur la catégorie sélectionnée, le bon jeu et la bonne page. Traité dans l'entrée 5.
  - Autres critères : non précisés avant le code.

- **Complément du 2026-12-14 : filtres par catégorie (reformulé)**
  - Comportement : à partir de 1280 px, tous les boutons sont sur une même ligne. De 768 à 1279 px, toujours une seule ligne, avec des boutons plus petits. Sous 768 px, 3 boutons par ligne (disposition choisie parmi les propositions de l'IA).
  - Justification des seuils : non donnée avant le code.
  - Contraintes : disposition en flex, responsive en Tailwind.
  - Critères d'acceptation : aucun défilement horizontal ou vertical dans les filtres, tous les boutons visibles sans dépassement, `npm run build` et `npm run lint` sans erreur.
  - Ajustement après essai : icônes et noms des filtres un peu plus grands à toutes les largeurs.
  - Ajustement : icônes remplacées par des SVG Tabler Icons (licence MIT) que j’ai téléchargés, affichées en orange ; celle des monstres, ajoutée ensuite, vient de game-icons.net (CC BY 3.0, fond noir retiré par l’IA).
  - Ajustement : les icônes de la navbar sont aussi remplacées par des SVG que j’ai téléchargés (Tabler Icons ; encyclopédie : game-icons.net).
  - Ajustement : sur l’accueil, les 12 cases du mini inventaire reprennent les icônes des catégories, complétées par un bouclier, un arc et une gemme (anciens dessins de l’accueil).
  - Ajustement (vérifié et validé après coup, le 2026-12-14) : icônes des cartes d’échange de l’accueil, et trois autres icônes (accueil et « à propos »), remplacées par les fichiers de `public/icons/`.

### 2. Prompt
Comme pour l'entrée 1, il n'y a pas de prompt unique : le résultat vient de plusieurs échanges avec l'IA (spécification, précisions, puis corrections après essais). J'y ai notamment demandé d'utiliser Tailwind avec les classes CSS adéquates.

### 3. Analyse du résultat
Tableau rédigé par l'IA à ma demande, à partir de mes décisions et de mes retours.

| Élément proposé | Décision (conservé / corrigé / rejeté) | Justification |
| --- | --- | --- |
| `nbItems` passé de 20 à 12 dans `components/EncyclopediaList.tsx` | Conservé | C'est le nombre demandé dans ma spécification. 12 se divise par 2, 3 et 4 : les pages pleines remplissent des lignes complètes. |
| Grille de l'encyclopédie : `grid-cols-2 md:grid-cols-3 xl:grid-cols-4` (seuils 768 et 1280 px) | Conservé, avec le dernier seuil passé de 1024 à 1280 px | 1024 px correspond plutôt à des tablettes qu'à des ordinateurs. À partir de 1280 px, les 4 colonnes sont réservées aux ordinateurs. |
| Une seule colonne sous 1280 px (`grid-cols-1 xl:…`) sur l'accueil, à propos, mentions légales, footer et fiche détaillée | Conservé | Conforme à ma demande : la mise en page d'origine est réservée aux ordinateurs. |
| Retrait des `grid-template-columns`, `gap` et `@media` correspondants dans `styles/*.css` | Conservé | Un CSS écrit hors couche passe devant Tailwind : sans ce retrait, les classes ne s'appliqueraient pas. |
| Import de Tailwind dans `styles/global.css` (thème + utilitaires, sans preflight) | Conservé | Tailwind est chargé sans son reset, qui aurait modifié le style existant du site. |
| Navbar : noms des pages visibles sous les boutons sous 768 px, en CSS dans `styles/Navbar.css` | Corrigé : seuil porté à 1280 px | Sur tablette, sans survol, les noms n'étaient jamais visibles. |
| Menu repliable pour les catégories sous 768 px (essai jetable demandé pour voir) | Rejeté | Peu utile pour si peu de catégories. Choisir la catégorie aide à trouver un objet : les filtres doivent rester bien visibles. |
| Filtres en flex, 3 par ligne sous 768 px, une ligne au-dessus, sans défilement (`components/buttonCategory.tsx`) | Conservé | Disposition choisie à la place du menu : tous les filtres restent visibles. |
| Icônes en fichiers SVG (`public/icons/`) à la place des dessins écrits dans le code : filtres, navbar, inventaire de l'accueil | Conservé | Je voulais de vraies icônes : j'ai choisi les SVG qui me convenaient et je les ai adaptés à chaque emplacement. |

Critère d'acceptation sur le retour depuis une fiche vers la même catégorie, le même jeu et la même page : traité dans l'entrée 5.

Problèmes rencontrés pendant la session (faits constatés) :
- **1ʳᵉ version non fonctionnelle** : Tailwind n'était chargé nulle part (`@import "tailwindcss"` dans `app/globals.css`, jamais importé) et j'avais retiré `display: grid` du CSS. Résultat : un item par ligne. C'est Yann qui l'a constaté. Corrigé par l'import dans `styles/global.css`.
- **Cache du serveur de dev** : après la correction, le serveur `next dev` servait un CSS Tailwind périmé (sans `md:` ni `lg:`), donc toujours 2 colonnes. Résolu après vidage du cache `.next` et redémarrage (Yann a confirmé que tout fonctionnait ensuite).

### 4. Vérification
Seuls les tests réellement faits sont cochés (tests manuels du 2026-12-13 et du 2026-12-14) :
- [x] Testé à 320px, 768px, 1280px (et 767/768px et 1279/1280px pour les seuils)
- [x] Testé au clavier (surtout la page de l'encyclopédie)
- [x] Testé avec agrandissement à 200 %
- [x] `npm run build` sans erreur (relancé le 2026-12-13 après la correction de la navbar)

Vérifications propres à cette entrée (critères d'acceptation) :
- [x] Aucun scroll horizontal ni dépassement, page et filtres (mesuré par l'IA dans un navigateur sans fenêtre à 320, 375, 767, 768, 1024, 1279, 1280 et 1920 px, le 2026-12-14)
- [x] `npm run lint` (aucune erreur) et `npm run build` après la modification des filtres (lancés par l'IA le 2026-12-14)
- [x] Nouveaux filtres et icônes testés et validés par Yann (2026-12-14) : 320, 768 et 1280 px, clavier, agrandissement à 200 %
- [x] Dernière page : les items restants s'affichent
- [x] Navbar sur mobile : les noms des pages ne se chevauchent pas
- [x] Navbar entre 768 et 1279 px : noms des pages affichés sans chevauchement (après correction)
- [x] Logo utilisé comme « K » de « kokorok » : vérifié, y compris à 320 px (confirmé le 2026-12-14)

Changements demandés après ces tests (2026-12-13, reformulés à ma demande) : agrandir les boutons de la navbar, puis placer le nom « kokorok » en haut à gauche, sur la même ligne que des boutons encore plus grands.

Résultat : nom à gauche, boutons à droite (96 px, ou 70 px sous 860 px). Quand la place manque (petits téléphones), les boutons passent sous le nom : ce comportement a été proposé par l'IA. L'IA a contrôlé des captures d'écran à 320, 375, 768, 1024 et 1280 px. J'ai revérifié la navbar moi-même ensuite (2026-12-14).

Demande suivante (2026-12-13) : nom « kokorok » tout à gauche et boutons centrés au milieu de la page. Sous 700 px, les boutons passent sous le nom, toujours centrés (seuil proposé par l'IA).

Logo (2026-12-13) : j'ai fourni l'image et demandé de la détourer sur fond transparent, de la placer à côté de « kokorok » dans la navbar, d'agrandir un peu le nom et d'utiliser le même logo dans l'onglet et dans les résultats Google. L'IA a généré les fichiers avec `sharp`. L'icône d'écran d'accueil (iOS) garde le fond vert d'origine. Avec ce nom plus grand, les boutons passent sous le nom en dessous de 768 px (au lieu de 700).

Demande suivante : le logo devient la première lettre de « kokorok » dans la navbar. Le nom complet reste lu par les lecteurs d'écran (texte caché à l'écran).

## Entrée 3 : Page des régions de BOTW (3e endpoint de l'API)

> Entrée ouverte le 2026-12-11. Codée le 2026-12-14, zoom ajouté le 2026-12-15 ; analysée et testée.
>
> Contexte (voir `docs/CHOIX_TECHNIQUES.md` §2) : l'API propose `GET /v3/regions/all` (15 régions de BOTW : sanctuaires, sanctuaires du DLC, villages) et `GET /v3/regions/{nom}`. Yann a validé une page à part, sans lien avec les objets de l'encyclopédie.

### 1. Spécification (rédigée avant le prompt)
- **Objectif** (précisé le 2026-12-15, après le code) : une meilleure lecture de l’image de la carte et une meilleure expérience d’utilisation.
- **Fonctionnement** : une page unique pour le moment. Un clic sur une région fait apparaître ses informations plus bas (à côté de la liste sur grand écran, comme sur la maquette).
- **Maquettes** : deux maquettes fournies, bureau (`Regions.dc.html`) et mobile (`Regions-m.dc.html`).
- **Comportement responsive** :
  - Petit écran (moins de 768 px) : les régions sont affichées 2 par ligne. Les informations de la région tiennent sur une seule colonne, sauf les trois nombres (sanctuaires, sanctuaires du DLC, villages), qui restent sur la même ligne.
  - Moyen écran (de 768 à 1279 px) : la liste des régions passe à 3 par ligne. Les trois nombres restent sur la même ligne. Les noms et informations des sanctuaires sont affichés 2 par ligne, comme sur la maquette bureau.
  - Grand écran (1280 px et plus) : comme sur la maquette, avec la liste des régions à gauche.
  - Justification des seuils : ce sont les seuils standards déjà utilisés sur le reste du site.
- **Contraintes** (accessibilité, performance, sémantique, typage) :
  - Accessibilité : la page est navigable au clavier avec Tab.
  - Structure : reprendre la structure du code des pages précédentes, par exemple l'encyclopédie.
  - Typage : typer la réponse de l'API, comme pour les objets.
- **Compléments** :
  - Sur mobile et tablette, après le choix d'une région, la page défile jusqu'aux informations qui s'affichent.
  - Les villages sont affichés avec leur nombre et leurs noms.
  - Un 4e bouton dans la navbar, avant « About ». L'icône SVG sera fournie plus tard.
  - Garder la navbar et le footer actuels du site.
  - Remplacer la mention « Layout 2 · Master and detail » de la maquette par un texte en lien avec la page.
  - Utiliser les noms fournis par l'API.
- **Mise à jour de la spécification (2026-12-14, reformulée)** : afficher pour chaque région l'image de carte correspondante (15 images fournies). Elle se place sous le nom de la région, dans le bloc des informations. Sur mobile comme sur ordinateur, elle est seule sur sa ligne et se réduit avec la fenêtre.
- **Seconde mise à jour (2026-12-14, reformulée)** : un clic sur une carte l'agrandit pour mieux la voir, sur toutes les plateformes. Ajouter aussi une mention pour les cartes.
- **Critères d'acceptation** :
  - `npm run lint` et `npm run build` passent sans erreur.
  - Aucun défilement horizontal, ni défilement vertical à l'intérieur des blocs.
  - Aucun dépassement : aucun élément ne sort de l'écran.
- **Correction demandée : zoom sur la carte agrandie (2026-12-15, reformulée, rédigée avant le code)** :
  - Objectif : que la carte soit lisible sur toutes les plateformes.
  - Gestes sur téléphone et tablette : pincer à deux doigts et toucher deux fois pour agrandir ; une fois la carte zoomée, se déplacer avec un doigt.
  - Retour à la taille normale : un clic sur l'image.
  - Fermeture et retour à la page : un clic en dehors de l'image, ou le bouton retour.
  - Responsive : même comportement sur tous les écrans, géré avec Tailwind.
  - Accessibilité : utilisable au clavier.
  - Critères d'acceptation : l'image ne dépasse pas ; elle reste dans le sens paysage.
  - Correction après le premier résultat (2026-12-15, reformulée) : sur ordinateur, un seul clic doit suffire pour agrandir, au lieu de deux, et la molette doit zoomer.
  - Ajustement (2026-12-15, reformulé) : sur la page Régions, sur ordinateur, texte un peu plus grand, sauf les titres (tailles et seuil de 1280 px choisis par l’IA).
  - Ajustement (2026-12-15, reformulé) : sur la page Régions seulement, interface un peu agrandie, et noms des régions plus grands dans la liste, sur ordinateur (agrandissement de 10 % et 19 px choisis par l’IA).
  - Refactorisation demandée (2026-12-15, reformulée, avant le code) : le zoom de la carte n’est monté qu’à l’ouverture de la vue agrandie ; les listes de la région passent par un composant créé pour cela. Objectif : alléger la page grâce au chargement du zoom à la demande ; factoriser le code avec le composant, pour le relire et le comprendre plus facilement. Critères d’acceptation : non précisés avant le code.

### 2. Prompt
Échanges en plusieurs messages (reformulés) : j'ai rappelé les données disponibles, fourni les deux maquettes et la spécification ci-dessus, puis répondu aux questions de l'IA (seuils, critères d'acceptation, villages, navbar, défilement, texte de la maquette).

Pour la refactorisation (2026-12-15, reformulé) : j'ai demandé une relecture de la page des régions, puis choisi deux des propositions de l'IA et donné leur objectif (section 1).

Pour le zoom (2026-12-15) : j'ai demandé à pouvoir zoomer dans la carte agrandie sur toutes les plateformes, puis répondu aux questions de l'IA (objectif, gestes, fermeture, écrans, clavier, critères).

### 3. Analyse du résultat
| Élément proposé | Décision (conservé / corrigé / rejeté) | Justification |
| --- | --- | --- |
| Adresse `/botw-regions` et titre « Breath of the Wild Regions and Shrines » | Conservé | Une page à part : les lieux des objets ne portent pas les mêmes noms que les régions. Le titre indique que seul Breath of the Wild est couvert. |
| `getRegions()` dans `data/api.ts` (`regions/all`, cache `days`) et types dans `types/regions.ts` | Conservé | C’est le 3e endpoint exigé par le devoir, avec une réponse typée comme pour les objets. |
| Page en composant serveur, choix de la région dans un composant client (`RegionExplorer.tsx`) | Conservé | Même structure que l’encyclopédie. La page est unique, le choix de la région reste dans le navigateur. |
| Les 15 régions écrites dans le HTML, une seule affichée (référencement) | Conservé | Le contenu reste lisible par les moteurs de recherche. |
| Première région affichée au chargement | Conservé | Conforme à la maquette. |
| Sous 1280 px : défilement vers les informations, et focus clavier déplacé avec lui | Conservé | Les informations sont sous la liste. Sans déplacer le focus, la touche Tab ramènerait à la liste. |
| « Layout 2 · Master and detail » remplacé par « Breath of the Wild · Field guide », phrase sous le titre retirée | Conservé | La mention de la maquette devait être remplacée par un texte en lien avec la page. |
| 4e bouton « Regions » dans la navbar, icône Tabler (`regions.svg`), boutons rapprochés sous 768 px | Conservé | Bouton placé avant « About », comme prévu dans la spécification. |
| `error.tsx` avec le même message que l’encyclopédie | Conservé | Une panne de l’API reste visible, avec le même message partout. |
| Images dans `public/images/regions/`, nommées d’après l’API, chargées seulement pour la région affichée (`loading="lazy"`) | Conservé | Les régions masquées ne téléchargent pas leur image. |
| Carte agrandie dans un `<dialog>` (`RegionMap.tsx`), fermée par Échap, « Close » ou un clic | Corrigé : bouton « Back », Échap ou clic à côté de l’image | Un clic sur l’image sert maintenant au zoom, et un bouton retour était demandé. |
| Sur écran en hauteur, carte tournée d’un quart de tour | Rejeté | La carte doit rester dans le sens paysage ; le zoom permet de la lire. |
| Mention « © Nintendo » sous la carte et dans les mentions légales | Conservé | Les cartes sont des images du jeu. |
| Zoom écrit à la main avec les Pointer Events (`ZoomableImage.tsx`), sans bibliothèque | Conservé | Un même code pour le doigt et la souris. |
| À la souris : double clic pour agrandir, sans molette (première version) | Corrigé : un seul clic, et zoom à la molette | Sur ordinateur, un seul clic doit suffire. |
| Molette et pincement sur pavé tactile : zoom sur l’endroit survolé, sans zoom du navigateur | Conservé | On agrandit l’endroit visé, sans faire défiler la page. |
| Au clavier : Entrée ou Espace, + et −, flèches, Échap | Conservé | La carte doit être utilisable au clavier. |
| Zoom maximum ×4, double toucher à ×2,5 | Conservé | La carte devient lisible sur petit écran. Limite connue : au-delà d’environ ×2, elle devient floue sur grand écran. |
| Toucher sur l’image traité au relâchement du doigt (`pointerup`) au lieu du clic | Conservé | Après un déplacement rapide, le navigateur n’envoie pas toujours le clic du toucher suivant. |
| Tout le site agrandi sur ordinateur (de 90 à 100 %) | Rejeté | Seule la page Régions devait être agrandie. |
| Page Régions sur ordinateur : interface agrandie de 10 %, texte plus grand (sauf les titres), noms des régions à 19 px | Conservé | Meilleure lecture de la page. |
| Refactorisation : `ZoomableImage` monté seulement quand la vue est ouverte (`RegionMap.tsx`), à la place de la clé qui le remettait à zéro | Conservé | La page est optimisée et allégée. |
| Refactorisation : composant `components/CardList.tsx` pour les sanctuaires, ceux du DLC et les villages | Conservé | Le code est plus facile à comprendre. |

### 4. Vérification
- [x] Testé à 320px, 768px, 1280px (2026-12-15)
- [x] Testé au clavier (2026-12-15)
- [x] Testé avec agrandissement à 200 % (2026-12-15)
- [x] `npm run lint` (aucune erreur) et `npm run build` (lancés par l'IA le 2026-12-14)
- [x] Aucun défilement horizontal, dépassement ni bloc défilant, les 15 régions choisies une à une (mesuré par l'IA dans un navigateur sans fenêtre à 320, 375, 767, 768, 1279, 1280 et 1920 px, le 2026-12-14, relancé après l'ajout des images)
- [x] Carte agrandie : entière à l'écran sans défilement, ouverte avec Entrée, fermée avec Échap, focus revenu sur la carte (mesuré par l'IA dans un navigateur sans fenêtre à 320×640, 375×800, 800×375, 768×1024, 1280×800 et 1920×1080, le 2026-12-14)
- [x] Message d'erreur quand l'API est coupée (2026-12-15)
- [x] Zoom : double toucher ou double clic, déplacement arrêté aux bords, retour à la taille normale, clic à côté, bouton « Back », Entrée, flèche et Échap, pincement sur les tailles tactiles (mesuré par l'IA dans un navigateur sans fenêtre à 320×640, 375×800, 800×375, 768×1024, 1280×800 et 1920×1080, le 2026-12-15 ; `npm run lint` et `npm run build` sans erreur)
- [x] Sur ordinateur, un seul clic agrandit et la molette zoome (jusqu'à ×4 puis retour) sans faire défiler la page (mesuré par l'IA à 1280×800 et 1920×1080, le 2026-12-15, après la correction ; autres gestes relancés, `npm run lint` et `npm run build` sans erreur)
- [x] Zoom testé sur un vrai téléphone (pincement, double toucher, retour du téléphone) (2026-12-15)
- [x] Après la refactorisation : `npm run lint` (aucune erreur) et `npm run build` ; HTML de la page identique à la version précédente hors zoom, qui passe de 15 exemplaires au chargement à 0 (lancés par l'IA le 2026-12-15)
- [x] Après la refactorisation : ouverture avec Entrée, zoom, flèche, molette, clics, Échap, réouverture à la taille normale, fermeture par clic à côté, focus revenu sur la carte, aucun défilement horizontal (mesuré par l'IA dans un navigateur sans fenêtre à 320×640, 768×1024 et 1280×800, le 2026-12-15)
- [x] Après la refactorisation : zoom retesté sur un vrai téléphone, testé et validé (confirmé par Yann le 2026-12-15)

## Entrée 4 : Effets visuels (apparition des cartes et des pages, onde au clic)

> Entrée ouverte le 2026-12-14

### 1. Spécification (rédigée avant le prompt)
- **Objectif** (le mien) : rendre la navigation sur le site plus agréable et renforcer l'immersion.

Tout ce qui suit est **proposé par l'IA** à ma demande.

- **Comportement** :
  - Scan d'apparition : sur la fiche, une ligne cyan révèle l'image une fois (environ 1,2 s), puis le balayage en boucle existant reprend.
  - Matérialisation des cartes : les cartes apparaissent l'une après l'autre quand elles arrivent dans la grille (arrivée, jeu, catégorie, pagination, recherche).
  - Onde au clic : sur les catégories, le choix du jeu et la pagination. Pas sur les cartes, qui changent de page au clic.
- **Comportement responsive** :
  - Petit, moyen et grand écran : effets identiques.
  - Justification des seuils : aucun seuil. Les effets ne changent pas la mise en page et se déclenchent au toucher comme à la souris.
- **Contraintes** (accessibilité, performance, sémantique, typage) : aucune animation si l'utilisateur demande moins de mouvement ; onde déclenchée aussi au clavier ; aucune bibliothèque ; CSS seul quand c'est possible ; pas de nouvel élément lu par les lecteurs d'écran ; TypeScript sans `any`.
- **Critères d'acceptation** :
  - L'image et les cartes sont toujours visibles à la fin, et tout de suite quand les animations sont réduites.
  - L'onde part du point cliqué, ou du centre au clavier.
  - Les effets n'empêchent pas de cliquer.
  - `npm run lint` et `npm run build` passent sans erreur.

- **Mise à jour de la spécification (2026-12-14, reformulée)** : ajouter un effet d'affichage à l'accueil et aux autres pages. Parmi les propositions de l'IA, j'ai choisi la révélation au défilement pour l'accueil et la matérialisation au chargement pour les autres pages.
- **Mise à jour après essai (2026-12-14, reformulée)** : retirer le scan d'apparition et ajouter l'onde au clic sur les cartes. Cela remplace les points « Scan d'apparition » et « Pas sur les cartes » ci-dessus.

### 2. Prompt
Échanges en plusieurs messages (reformulés) : j'ai demandé quels effets se rapprocheraient de la tablette Sheikah, puis de mettre en place le scan d'apparition, la matérialisation des cartes et l'onde au clic. J'ai donné l'objectif, puis demandé à l'IA de compléter la spécification.

### 3. Analyse du résultat
| Élément proposé | Décision (conservé / corrigé / rejeté) | Justification |
| --- | --- | --- |
| Scan d'apparition en CSS (`styles/ItemDetail.css`) : `clip-path` sur l'image et premier passage rapide de la ligne | Rejeté | Retiré à ma demande : l'effet retardait l'affichage de l'image, et l'attente pouvait être longue pour l'utilisateur. |
| Apparition des cartes (`styles/ItemCard.css`), décalée de 40 ms par carte avec une propriété `index` | Conservé | Validé après essai (2026-12-14). |
| Onde au clic : `components/ripple.tsx` (un écouteur pour la page) et `styles/Ripple.css` | Conservé | Validé après essai (2026-12-14). |
| Onde au clic sur les cartes, avec ouverture de la fiche retardée de 0,3 s | Conservé | Ajoutée à ma demande après essai. |
| Apparition des blocs (`styles/shared.css`) : `.reveal` au défilement sur l'accueil (`components/reveal.tsx`), `.appear` au chargement ailleurs (CSS seul) | Conservé | Validé après essai (2026-12-14). |

Problème rencontré : la révélation au défilement en CSS seul (`animation-timeline`) ne fonctionnait pas chez moi. L'IA l'a remplacée par un `IntersectionObserver` qui lance une animation de 800 ms.

Problème rencontré : la première version de l'onde était presque invisible (constaté par Yann). Anneau fin, transparent au centre et trop grand pour les petits boutons. L'IA l'a remplie, dimensionnée selon le bouton et portée de 500 à 600 ms, puis a contrôlé par capture d'écran. Elle restait ensuite peu visible sur le choix du jeu (cyan sur fond bleu clair) et sur la pagination : couleur sombre sur le jeu choisi et disque plus opaque.

Onde sur les cartes (mise à jour de la section 1) : pour qu'elle se voie, l'IA retarde l'ouverture de la fiche de 0,3 s (sauf clic vers un nouvel onglet et animations réduites).

### 4. Vérification
- [x] Testé à 320px, 768px, 1280px
- [x] Testé au clavier
- [x] Testé avec agrandissement à 200 %
- [x] Testé avec les animations réduites
- [x] L'onde part du point cliqué, ou du centre au clavier (confirmé le 2026-12-14)
- [x] Les effets n'empêchent pas de cliquer (confirmé le 2026-12-14)
- [x] `npm run lint` (aucune erreur) et `npm run build` (lancés par l'IA le 2026-12-14)

## Proposition écartée : `next/image` (2026-12-15)

Pas de code généré, donc pas de spécification.

- **Demande** (reformulée) : connaître les avertissements de `npm run lint` et la façon de les corriger, puis les effets du quota d'images de Vercel.
- **Proposition de l'IA** : remplacer les `<img>` par `<Image />` en ne générant qu'une largeur par image.
- **Ma décision** : rejetée. Le site contient beaucoup d'images, et la limite pourrait être vite atteinte. Les images ne s'afficheraient alors plus : c'est un problème sérieux que je préfère éviter. Détail : `docs/CHOIX_TECHNIQUES.md` §5.

## Entrée 5 : Retour de la fiche vers la liste (recherche et page dans l'adresse)

> Entrée ouverte le 2026-12-15. Spécification validée avant le code ; code écrit le 2026-12-15, validé et testé (entrée terminée).
>
> Contexte : le bouton « Back » de la fiche renvoie vers `/encyclopedia` sans rien retenir. Le jeu et la catégorie sont dans l'adresse, mais pas la recherche ni la page (`useState` dans `EncyclopediaList.tsx`, perdus à la navigation). Choix technique et alternatives écartées : `docs/CHOIX_TECHNIQUES.md` §10.

### 1. Spécification (rédigée avant le prompt)
- **Objectif** : depuis une fiche, un clic sur « Back » ramène sur la même page de la liste, avec le même jeu, la même catégorie et la même recherche.
- **Choix techniques** :
  - La recherche et le numéro de page vont dans l'adresse, mise à jour avec `window.history.replaceState` : pas de requête serveur supplémentaire, la frappe reste fluide et les résultats s'affichent en temps réel.
  - Le bouton « Back » utilise `router.back()`.
- **Règles de retour à la page 1** :
  - Changement de catégorie : retour à la page 1.
  - Changement du texte de recherche : retour à la page 1.
  - Changement de jeu : la page et la recherche sont conservées. Si cette page n'existe pas dans l'autre jeu, on bascule sur une page qui existe (la dernière).
  - Changement de catégorie : la recherche est conservée.
- **Comportement responsive** :
  - Petit, moyen et grand écran : même bouton et même comportement, aucun changement de mise en page.
- **Cas particuliers** :
  - Fiche ouverte par un lien direct (pas d'historique) : le bouton mène à `/encyclopedia`.
  - Page invalide dans l'adresse (`?page=999`, `?page=abc`, `?page=0`) : afficher la page 404. (Conflit vu au code : `?page=999` ne peut pas donner 404 si le changement de jeu doit basculer sur une page existante ; voir section 3.)
- **Contraintes** :
  - Accessibilité : le bouton « Back » reste un vrai bouton, utilisable au clavier, avec un focus visible.
  - Typage : `q` et `page` sont validés et typés comme `game` et `category` dans `app/encyclopedia/page.tsx`.
  - Performance : aucune requête serveur à la frappe.
- **Critères d'acceptation** :
  - Je cherche `sword`, je vais en page 2, j'ouvre une fiche, je clique « Back » : je retrouve la page 2 de `sword`.
  - Même chose avec un jeu et une catégorie choisis.
  - Lien direct vers une fiche, puis « Back » : j'arrive sur `/encyclopedia`.
  - Aucune requête serveur à la frappe (onglet Réseau).
  - `npm run lint` et `npm run build` passent sans erreur.

### 2. Prompt
Échanges en plusieurs messages (reformulés) : j'ai décrit les deux problèmes (zoom sur la barre de recherche, retour de la fiche) et demandé de traiter d'abord le retour. J'ai demandé ce que change l'ajout de la recherche et de la page dans l'adresse, puis si la page se recharge à chaque lettre. J'ai choisi `window.history.replaceState` et `router.back()`, fixé les règles de retour à la page 1 (catégorie, recherche, jeu) et les cas particuliers, avec une 404 pour la page invalide. Puis j'ai demandé le code.

### 3. Analyse du résultat
| Élément proposé | Décision (conservé / corrigé / rejeté) | Justification |
| --- | --- | --- |
| `q` et `page` écrits dans l'adresse avec `window.history.replaceState` (`EncyclopediaList.tsx`) | Conservé | Choix que j'ai fait : pas de requête serveur, frappe fluide. `router.replace` aurait demandé une requête à chaque lettre. |
| `BackButton` : vrai `<button>` avec `router.back()`, ou `router.push('/encyclopedia')` si la liste n'a pas été visitée dans l'onglet (`sessionStorage`) | Conservé | Répond au lien direct ; limite connue : `docs/CHOIX_TECHNIQUES.md` §10. |
| Boutons de catégorie et de jeu rendus en composants clients qui lisent l'adresse (`useSearchParams`) | Conservé | Les liens doivent connaître la recherche et la page, qui changent sans passer par le serveur. |
| Page invalide : 404 pour `abc` ou `0`, mais redirection vers la dernière page pour une page trop grande (au lieu de la 404 que j'avais demandée pour `?page=999`) | Conservé (validé par moi après test) | Je voulais une 404 pour `?page=999` et un basculement vers une page existante au changement de jeu. Le serveur ne peut pas distinguer les deux cas : j'ai gardé le basculement, qui est indispensable. |
| Filtre par nom déplacé dans `data/search.ts`, partagé entre le serveur et la liste | Conservé | Une seule règle pour calculer la dernière page et pour afficher la liste. |
| Reset du style du `<button>` dans `ItemDetail.css` | Conservé | Le bouton garde l'apparence de l'ancien lien. |

### 4. Vérification
- [x] `npm run lint` (aucune erreur, 6 avertissements `<img>` connus) et `npm run build` sans erreur (lancés par l'IA le 2026-12-15)
- [x] Réponses du serveur sur la version compilée (testées par l'IA le 2026-12-15 avec `curl`) : `?page=abc` affiche la 404 avec `noindex` ; `?game=botw&page=999` redirige vers la page 33 ; `?q=sword&page=2` affiche `sword` dans le champ et « 2 / 2 »
- [x] Critères d'acceptation testés dans le navigateur par Yann et validés (retour avec recherche et page 2, avec jeu et catégorie, lien direct, aucune requête à la frappe dans l'onglet Réseau) — confirmé par Yann le 2026-12-15
- Largeurs (320, 768, 1280 px) : non concernées, la modification ne change pas la mise en page.
- [x] Clavier : le bouton « Back » reste atteignable (Tab) et activable (Entrée). C'était un lien, c'est maintenant un `<button>` natif. Confirmé par Yann le 2026-12-15 : il revient à la bonne liste.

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
