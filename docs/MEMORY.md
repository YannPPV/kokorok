# MEMORY — journal des conversations

Dernière mise à jour : 2026-12-15

Journal bref et daté : ce que Yann a demandé et décidé pendant les sessions avec l'agent IA. Il ne recopie pas le contenu des autres fichiers, il renvoie vers eux (répartition dans `AGENTS.md`). Les tâches sont dans `docs/CURRENTS.md`, les décisions détaillées dans `docs/CHOIX_TECHNIQUES.md`, les tests dans `AI_LOG.md`.

## 2026-12-10 — Passage du JSON local à l'API

- **Demande de Yann** : remplacer la lecture du JSON local par des appels à l'API Hyrule Compendium, sans back, en reproduisant les champs `game` et `slug` ajoutés par `script/fetch-items.mts`.
- **Décisions** (détail dans `docs/CHOIX_TECHNIQUES.md` §2) : pages générées au build (option B, `'use cache'`), `cacheLife('days')`, message d'erreur en cas de panne (pas de repli sur le JSON), 2 endpoints (`all`, `category`) avec `entry` repoussé, filtre par un appel `category` avec jeu et catégorie dans l'adresse, pagination hors adresse.
- **Règle rappelée** : pas de code avant que Yann ait écrit sa spécification dans `AI_LOG.md` (voir `AGENTS.md`).

## 2026-12-11 — Plan validé, code écrit, `next/image` en réserve

- **Plan des fichiers validé** par Yann (`docs/CHOIX_TECHNIQUES.md` §4), puis code écrit sur sa demande (« code »). État et reste à faire : `docs/CURRENTS.md`, section « En cours ».
- **Ancien code** : pas mis en commentaire ; commentaire explicatif en tête des fichiers devenus inutiles (`docs/CHOIX_TECHNIQUES.md` §1).
- **Bouton « Retour » de la fiche** : repoussé par Yann (`docs/CURRENTS.md`, « Améliorations techniques »).
- **Message d'erreur** : voulu par Yann, formulation en anglais discutée (`docs/CHOIX_TECHNIQUES.md` §4).
- **`next/image`** : décidé de ne pas l'inclure maintenant (`docs/CHOIX_TECHNIQUES.md` §5).
- **Mises en forme d'`AI_LOG.md`** : toute la mise en forme de l'entrée 1 (orthographe, reformulations) a été faite à la demande de Yann.
- **Nettoyage des documents** : doublons supprimés entre `CURRENTS`, `CHOIX_TECHNIQUES`, `MEMORY`, `README` ; règles anti-doublon ajoutées à `AGENTS.md`.
- **3e endpoint** : Yann valide une page à part pour les régions de BOTW (`/v3/regions/all`), sans lien avec les objets. Entrée 3 ouverte dans `AI_LOG.md`, spécification à écrire par Yann (`docs/CHOIX_TECHNIQUES.md` §2).
- **Remarque** : le pourcentage de contexte donné en début de session est une estimation ; la ligne de statut de Yann fait foi.

## 2026-12-11 (suite) — Responsive en Tailwind

- **Spécification de Yann** (citée dans `AI_LOG.md`, entrée 2) : une colonne sous 1280 px sur accueil, à propos, mentions légales, footer et fiche détaillée ; encyclopédie en 2 / 3 / 4 colonnes (768 et 1280 px) ; navbar : on garde les carrés, avec les noms des pages sous les boutons sur mobile ; Tailwind plutôt que le CSS existant.
- **Code écrit** après cette spécification. Choix techniques : `docs/CHOIX_TECHNIQUES.md` §6. Tests : à faire par Yann (`AI_LOG.md`, entrée 2, section 4).

## 2026-12-13 — Reprise, journal restauré, navbar corrigée

- **Bloc disparu d'`AI_LOG.md`** (fin de l'entrée 1, début de l'entrée 2) : restauré depuis le dernier commit et l'historique de session.
- **Demandes de Yann** : remplir l'analyse de l'entrée 2 à partir de ses retours ; dans `AI_LOG.md`, reformuler ses propos en phrases structurées et claires au lieu de les recopier.
- **Navbar** : noms des pages affichés sous 1280 px (`AI_LOG.md`, entrée 2).

## 2026-12-14 — Nettoyage du CSS, seuils, règle responsive

- **Demande de Yann** : que le TypeScript pèse plus que le CSS sur GitHub. Styles répétés mis en commun, sans entrée d'`AI_LOG.md` à sa demande (nettoyage) : `docs/CHOIX_TECHNIQUES.md` §7.
- **Seuils** harmonisés sur 768 et 1280 px ; boutons de la navbar et des catégories grands à partir de 768 px.
- **Règle responsive** validée par Yann : `docs/CHOIX_TECHNIQUES.md` §6. Migration lancée puis arrêtée par Yann avant tout changement, pour passer la main : `docs/CURRENTS.md`, « En cours ».
- **Migration faite** à la demande de Yann, avec comparaison des styles avant et après : `docs/CHOIX_TECHNIQUES.md` §6. Défauts antérieurs trouvés : `docs/CURRENTS.md`.
- **Demande de Yann** : retirer la migration Tailwind d'`AI_LOG.md` (les choix restent dans `docs/CHOIX_TECHNIQUES.md` §6). Site déployé.
- **Demande de Yann** : corriger les polices, la page active de la navbar et le CSS inutilisé du footer (polices : `docs/CHOIX_TECHNIQUES.md` §8).

## 2026-12-14 (suite) — Effets visuels

- **Demandes de Yann** : ratio CSS / TypeScript et réduction possible du CSS (rien de modifié), puis des effets proches de la tablette Sheikah.
- **Spécification** : Yann a donné l'objectif puis demandé à l'IA de compléter ; c'est signalé dans `AI_LOG.md`, entrée 4.
- **Après essais** : scan d'apparition retiré, onde ajoutée aux cartes, puis effet d'affichage des pages (révélation au défilement pour l'accueil, matérialisation ailleurs). Choix : `docs/CHOIX_TECHNIQUES.md` §9.
- **Validation** : Yann indique que tout est bon.

## 2026-12-14 (soir) — Page des régions

- **Demande de Yann** : coder la page à partir de ses deux maquettes et de sa spécification (`AI_LOG.md`, entrée 3).
- **Décisions** : page unique, 4e bouton « Regions » avant « About » (icône fournie ensuite par Yann), navbar et footer actuels, noms de l’API : `docs/CHOIX_TECHNIQUES.md` §2.
- **Cartes des régions** : 15 images fournies par Yann, sous le nom de chaque région, agrandies au clic, avec mention Nintendo : `docs/CHOIX_TECHNIQUES.md` §2.

## 2026-12-15 — Zoom sur les cartes

- **Demande de Yann** : pouvoir zoomer dans la carte agrandie sur toutes les plateformes (spécification : `AI_LOG.md`, entrée 3 ; choix : `docs/CHOIX_TECHNIQUES.md` §2).
- **`next/image`** : écarté par Yann (`docs/CHOIX_TECHNIQUES.md` §5).
- **Langue** : Yann veut un site en anglais et déclaré comme tel (`docs/SEO.md`, « Langue »).

## 2026-12-15 (suite) — Retour de la fiche

- **Demande de Yann** : après un clic sur « Back », retrouver la même page, catégorie, jeu et recherche. Il choisit `window.history.replaceState` et `router.back()` ; spécification : `AI_LOG.md`, entrée 5 ; choix : `docs/CHOIX_TECHNIQUES.md` §10.
- **Zoom de la barre de recherche** : cause trouvée (`html { zoom: 0.9 }` réduit le texte à 14,4 px), corrigée à la demande de Yann sans entrée d'`AI_LOG.md` : `docs/CHOIX_TECHNIQUES.md` §11.
