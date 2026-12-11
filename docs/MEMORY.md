# MEMORY — journal des conversations

Dernière mise à jour : 2026-12-11 (choix du 3e endpoint)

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
- **Entrée 2 (grille Tailwind)** : code annulé à la demande de Yann, à rejouer sur un autre PC depuis `AI_LOG.md`.
- **Mises en forme d'`AI_LOG.md`** : toute la mise en forme de l'entrée 1 (orthographe, reformulations) a été faite à la demande de Yann.
- **Nettoyage des documents** : doublons supprimés entre `CURRENTS`, `CHOIX_TECHNIQUES`, `MEMORY`, `README` ; règles anti-doublon ajoutées à `AGENTS.md`.
- **3e endpoint** : Yann valide une page à part pour les régions de BOTW (`/v3/regions/all`), sans lien avec les objets. Entrée 3 ouverte dans `AI_LOG.md`, spécification à écrire par Yann (`docs/CHOIX_TECHNIQUES.md` §2).
- **Remarque** : le pourcentage de contexte donné en début de session est une estimation ; la ligne de statut de Yann fait foi.
