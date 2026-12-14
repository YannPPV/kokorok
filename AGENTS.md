## Contexte du projet

**kokorok** (dépôt `kokorok`) est un site communautaire autour de *Zelda : Breath of the Wild* (BOTW) et *Tears of the Kingdom* (TOTK). Pour l'instant, il propose une encyclopédie des objets (matériaux, monstres, trésors, équipements, créatures). Les fonctionnalités d'échange et de partage de créations sont annoncées comme « à venir ».

**Objectif actuel : mettre le site en ligne pour un devoir de web design.** Le rendu visuel, l'accessibilité, le responsive et un déploiement fonctionnel comptent plus que l'ajout de nouvelles fonctionnalités.

### Évaluation : règles à respecter (lire `docs/EVALUATION.md`)

Le détail du sujet (stack imposée, exigences obligatoires, barème, soutenance, rendu) est dans **`docs/EVALUATION.md`**. À lire avant toute tâche importante. Rendu : **dimanche 20 décembre 2026, 23h59**.

Règles qui changent ma façon de travailler (usage de l'IA) :
- **Avant tout code significatif** (composant, mise en page, logique d'appel API, débogage non trivial) : demander à Yann sa spécification, la noter dans une nouvelle entrée de `AI_LOG.md` (section 1, avec ses propres mots, sans la réécrire ni la compléter à sa place), et ne pas coder tant qu'elle n'est pas écrite. Elle contient : objectif, comportement petit/moyen/grand écran avec justification des seuils, contraintes (accessibilité, performance, sémantique, typage), critères d'acceptation.
- **Après la génération** : aider Yann à compléter l'entrée (prompt, analyse du résultat conservé/corrigé/rejeté, vérification). `AI_LOG.md` est à la racine, 3 entrées minimum, modèle dans `docs/EVALUATION.md`. Ne cocher que les tests réellement faits, sans jamais inventer un test ni un résultat. Mettre aussi `docs/CURRENTS.md` à jour si besoin (tâche terminée, nouvelle tâche, exigence du devoir changée d'état).
- Ne jamais inventer une spécification après coup, un test non réalisé ou un score d'audit.
- Yann décide de ce qui est conservé, corrigé ou rejeté, et le justifie. Expliquer le code produit : il doit pouvoir le commenter et le modifier en direct à la soutenance.
- Les simples questions de syntaxe n'ont pas à être journalisées.

### Stack
- Next.js 16 (App Router), React 19, TypeScript, Tailwind 4 (via `@tailwindcss/turbopack`).
- Le style est dans des fichiers CSS (un par composant, plus `shared.css` pour les styles communs) dans `styles/`, et en classes Tailwind dans le JSX.
- **Règle responsive** : tout ce qui change avec la largeur d'écran s'écrit en Tailwind ; les fichiers CSS gardent ce qui ne change pas. Ne pas ajouter de `@media` de largeur. Mode d'emploi : `docs/CHOIX_TECHNIQUES.md` §6.
- Les données viennent de l'API Hyrule Compendium, appelée côté serveur par `data/api.ts` (cache `'use cache'`). Chaque objet reçoit `game` et un `slug` (calculé par `data/slug.ts`). Détail des appels et des choix : `docs/CHOIX_TECHNIQUES.md`.
- `script/fetch-items.mts` et `public/data/*.json` ne sont plus utilisés par l'application (gardés pour l'historique).

### Structure
- `app/` : pages (`/`, `/about`, `/encyclopedia`, `/encyclopedia/[game]/[slug]`, `/mentions-legales`, `not-found`) et `app/encyclopedia/error.tsx`.
- `components/` : composants réutilisables. `types/` : types TypeScript. `data/` : appels API (`api.ts`) et slug.

### Documents du projet : un sujet = un seul fichier

Chaque information vit à **un seul endroit**. Les autres fichiers la citent en une phrase et renvoient vers lui, sans la recopier.

| Fichier | Contient | Ne contient pas |
|---|---|---|
| `AGENTS.md` | Règles de travail, stack, structure, carte des documents | État du projet, décisions détaillées |
| `docs/EVALUATION.md` | Sujet du devoir (ne pas modifier sans demande de Yann) | Notre avancement |
| `docs/CURRENTS.md` | État : comment reprendre, fait / en cours / à faire, état des exigences du devoir | Raisonnements, comparaisons d'options, détail du code |
| `docs/CHOIX_TECHNIQUES.md` | Décisions techniques : contexte, options, choix, conséquences, récap des appels API, idées en réserve | Tâches et avancement |
| `docs/SEO.md` | État du référencement, liste SEO à faire, mesures | Le reste du projet |
| `docs/MEMORY.md` | Journal bref daté : demandes de Yann et décisions de session, avec renvoi vers le fichier qui les détaille | Tout ce qui est déjà dans un autre fichier |
| `AI_LOG.md` | Journal de l'usage de l'IA (spécification de Yann, prompt, analyse, vérification) | Plan technique, état du projet |
| `README.md` | Présentation publique du projet (rendu du devoir) | Notes de travail, choix en discussion |

Règles pour éviter les doublons :
- **Avant d'écrire**, chercher si l'information existe déjà (`grep` sur le sujet). Si oui, la modifier là-bas, ne pas la recopier ailleurs.
- **Une décision** s'écrit dans `docs/CHOIX_TECHNIQUES.md` seulement. `CURRENTS.md` et `MEMORY.md` renvoient vers sa section (« voir `docs/CHOIX_TECHNIQUES.md` §2 »).
- **Un état** (fait, en cours, à faire) s'écrit dans `docs/CURRENTS.md` seulement. Une tâche en cours tient en 1 à 3 lignes ; le détail va dans `CHOIX_TECHNIQUES.md` ou `AI_LOG.md`.
- **Un constat de test** s'écrit dans `AI_LOG.md` (section 4 de l'entrée concernée). `CURRENTS.md` indique seulement s'il reste des tests à faire.
- **Un résultat qui change** (par exemple un appel d'API, un score) : corriger l'ancienne valeur partout où elle apparaît (`grep`), ne pas ajouter une phrase « mise à jour » à côté de l'ancienne.
- **Pas d'historique dans les fichiers d'état** : `CURRENTS.md` et `SEO.md` décrivent le présent. Ce qui est terminé passe en une ligne dans « Fait ». Seul `MEMORY.md` garde le déroulé daté.
- **Pas de texte barré** (`~~...~~`) ni de décision « en attente » déjà tranchée : supprimer la ligne.
- **Un document par sujet**, pas de nouveau fichier si un existant convient. Si un nouveau fichier est nécessaire, l'ajouter au tableau ci-dessus.
- En fin de tâche, relire les fichiers touchés : une même information ne doit pas apparaître dans deux d'entre eux.

### Conventions de travail
- Répondre et commenter en français.
- Faire des changements ciblés, sans refactorer ce qui n'est pas demandé.
- Branche de travail : `dev` (`main` sert à la mise en ligne). Ne commiter que sur demande.
- Avant de reprendre le travail, lire `docs/CURRENTS.md` (à faire, en cours, comment reprendre), `docs/SEO.md` (état du SEO) et `docs/EVALUATION.md` (règles du devoir). `docs/CHOIX_TECHNIQUES.md` et `docs/MEMORY.md` se lisent au besoin.
- **Mise à jour de `docs/CURRENTS.md`** : dès qu'une modification change l'état du projet (tâche terminée, nouvelle tâche, travail en cours, changement de procédure pour reprendre le projet), mettre à jour `docs/CURRENTS.md` dans la foulée, sans attendre la fin de la session. Ne pas le modifier si rien n'a changé dans son contenu. Mettre aussi à jour la date « Dernière mise à jour ». Respecter la répartition du tableau ci-dessus.
- **Mise à jour de `docs/SEO.md`** : même principe pour le SEO. Dès qu'une modification touche au référencement (métadonnées, `lang`, sitemap, robots, rendu serveur/client, images, données structurées), mettre à jour `docs/SEO.md` (tableau de résumé, liste à faire, historique, date).
- **Début de chaque session** : commencer par un court résumé de la gestion de mémoire (ce qui est enregistré en mémoire et l'état de `docs/CURRENTS.md`), puis indiquer le pourcentage de contexte **restant** (« Contexte restant : ~X % »). Si le chiffre exact n'est pas disponible, donner une estimation en le précisant.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
