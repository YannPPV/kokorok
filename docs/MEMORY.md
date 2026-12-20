# MEMORY — journal de développement

Dernière mise à jour : 2026-12-20

Journal bref et daté des demandes et des décisions prises pendant le projet. Il ne recopie pas le contenu des autres fichiers, il renvoie vers eux : l'état est dans `docs/CURRENTS.md`, les décisions détaillées dans `docs/CHOIX_TECHNIQUES.md`, les tests et l'usage de l'IA dans `AI_LOG.md`.

## 2026-12-10 — Passage du JSON local à l'API

- **Demande** : remplacer la lecture du JSON local par des appels à l'API Hyrule Compendium, sans back, en reproduisant les champs `game` et `slug` ajoutés par `script/fetch-items.mts`.
- **Décisions** (détail dans `docs/CHOIX_TECHNIQUES.md` §2) : pages générées au build (option B, `'use cache'`), `cacheLife('days')`, message d'erreur en cas de panne (pas de repli sur le JSON), 2 endpoints (`all`, `category`) avec `entry` repoussé, filtre par un appel `category` avec jeu et catégorie dans l'adresse.
- **Règle de travail** : pas de code avant que la spécification soit écrite dans `AI_LOG.md`.

## 2026-12-11 — Plan validé, code écrit, `next/image` en réserve

- **Plan des fichiers validé** (`docs/CHOIX_TECHNIQUES.md` §4), puis code écrit.
- **Ancien code** : pas mis en commentaire ; commentaire explicatif en tête des fichiers devenus inutiles (`docs/CHOIX_TECHNIQUES.md` §1).
- **Message d'erreur** : formulation en anglais (`docs/CHOIX_TECHNIQUES.md` §4).
- **`next/image`** : décidé de ne pas l'inclure (`docs/CHOIX_TECHNIQUES.md` §5).
- **Documents** : doublons supprimés entre les fichiers de suivi.
- **3e endpoint** : page à part pour les régions de BOTW (`/v3/regions/all`), sans lien avec les objets (`docs/CHOIX_TECHNIQUES.md` §2).

## 2026-12-11 (suite) — Responsive en Tailwind

- **Spécification** (citée dans `AI_LOG.md`, entrée 2) : une colonne sous 1280 px sur accueil, à propos, mentions légales, footer et fiche détaillée ; encyclopédie en 2 / 3 / 4 colonnes (768 et 1280 px) ; navbar : noms des pages sous les boutons sur mobile ; Tailwind plutôt que le CSS existant.
- **Choix techniques** : `docs/CHOIX_TECHNIQUES.md` §6.

## 2026-12-13 — Navbar corrigée

- **Navbar** : noms des pages affichés sous 1280 px (`AI_LOG.md`, entrée 2).
- **`AI_LOG.md`** : les propos sont reformulés en phrases structurées au lieu d'être recopiés.

## 2026-12-14 — Nettoyage du CSS, seuils, règle responsive

- **Objectif** : que le TypeScript pèse plus que le CSS sur GitHub. Styles répétés mis en commun : `docs/CHOIX_TECHNIQUES.md` §7.
- **Seuils** harmonisés sur 768 et 1280 px ; boutons de la navbar et des catégories grands à partir de 768 px.
- **Règle responsive** et migration, avec comparaison des styles avant et après : `docs/CHOIX_TECHNIQUES.md` §6.
- **Site déployé.**
- **Corrections** : polices (`docs/CHOIX_TECHNIQUES.md` §8), page active de la navbar, CSS inutilisé du footer.

## 2026-12-14 (suite) — Effets visuels

- **Demande** : des effets proches de la tablette Sheikah.
- **Spécification** : objectif donné, le reste proposé par l'IA ; c'est signalé dans `AI_LOG.md`, entrée 4.
- **Après essais** : scan d'apparition retiré, onde ajoutée aux cartes, puis effet d'affichage des pages (révélation au défilement pour l'accueil, matérialisation ailleurs). Choix : `docs/CHOIX_TECHNIQUES.md` §9.

## 2026-12-14 (soir) — Page des régions

- **Demande** : coder la page à partir de deux maquettes et de la spécification (`AI_LOG.md`, entrée 3).
- **Décisions** : page unique, 4e bouton « Regions » avant « About », navbar et footer actuels, noms de l'API : `docs/CHOIX_TECHNIQUES.md` §2.
- **Cartes des régions** : 15 images, sous le nom de chaque région, agrandies au clic, avec mention Nintendo : `docs/CHOIX_TECHNIQUES.md` §2.

## 2026-12-15 — Zoom sur les cartes, retour de la fiche

- **Zoom** sur la carte agrandie, sur toutes les plateformes (spécification : `AI_LOG.md`, entrée 3 ; choix : `docs/CHOIX_TECHNIQUES.md` §2).
- **`next/image`** écarté (`docs/CHOIX_TECHNIQUES.md` §5).
- **Langue** : site en anglais et déclaré comme tel (`docs/SEO.md`, « Langue »).
- **Bouton « Back »** : retrouver la même page, catégorie, jeu et recherche, avec `window.history.replaceState` et `router.back()` (`AI_LOG.md`, entrée 5 ; `docs/CHOIX_TECHNIQUES.md` §10).
- **Zoom de la barre de recherche** : cause trouvée (`html { zoom: 0.9 }` réduit le texte à 14,4 px), corrigée : `docs/CHOIX_TECHNIQUES.md` §11.

## 2026-12-19 — Vérification du sujet, finitions, mesures, captures

- **Conformité** avec `docs/EVALUATION.md` : les 9 exigences obligatoires sont remplies.
- **README** : justification de Tailwind (§2), démarche tirée de l'historique Git (§9), captures (§6), scores (§7).
- **Nettoyage** : `lib/item.tsx` supprimé, code commenté de `script/fetch-items.mts` retiré.
- **Images** : dimensions, `loading`, `svh`, images de carte agrandies : `docs/CHOIX_TECHNIQUES.md` §12.
- **Lighthouse** relevé sur les 6 pages : README §7. Le CLS non expliqué est noté dans `docs/CHOIX_TECHNIQUES.md` §12.
- **Captures** : 15 images (téléphone, tablette, ordinateur), renommées et allégées en PNG (15,5 Mo vers 2,4 Mo). Sans effet sur le site (`docs/` n'est pas servi).

## 2026-12-20 — Page des régions plus légère, relecture finale

- **EcoIndex** relevé sur les 6 pages (README §7). `/botw-regions` : D, 986 éléments, 0,418 Mo.
- **Cartes des régions** converties en WebP (`docs/CHOIX_TECHNIQUES.md` §2). Lighthouse mobile de la page : 91.
- **DOM de `/botw-regions`** : seule la région choisie est rendue (`docs/CHOIX_TECHNIQUES.md` §2). EcoIndex remesuré : D (986 éléments) devient B (231 éléments), README §7.
- **Fichiers inutilisés supprimés** : `script/fetch-items.mts` et `public/data/*.json`.
- **Relecture finale** des documents avant le rendu : consignes de travail et tâches à faire retirées, doublons et informations périmées corrigés.
