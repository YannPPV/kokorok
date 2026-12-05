## Contexte du projet

**Korok Swap** (dépôt `kokorok`) est un site communautaire autour de *Zelda : Breath of the Wild* (BOTW) et *Tears of the Kingdom* (TOTK). Pour l'instant, il propose une encyclopédie des objets (matériaux, monstres, trésors, équipements, créatures). Les fonctionnalités d'échange et de partage de créations sont annoncées comme « à venir ».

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
- Le style est surtout dans des fichiers CSS (un par composant) dans `styles/`.
- Les données viennent de l'API Hyrule Compendium. `script/fetch-items.mts` les télécharge dans `public/data/botw.json` et `public/data/totk.json` (avec un `slug` par objet, calculé par `data/slug.ts`).

### Structure
- `app/` : pages (`/`, `/about`, `/encyclopedia`, `/encyclopedia/[game]/[slug]`, `/mentions-legales`, `not-found`).
- `components/` : composants réutilisables. `types/` : types TypeScript. `data/` : chargement des données et slug.

### Conventions de travail
- Répondre et commenter en français.
- Faire des changements ciblés, sans refactorer ce qui n'est pas demandé.
- Branche de travail : `dev` (`main` sert à la mise en ligne). Ne commiter que sur demande.
- Avant de reprendre le travail, lire `docs/CURRENTS.md` (à faire, en cours, comment reprendre), `docs/SEO.md` (état du SEO) et `docs/EVALUATION.md` (règles du devoir).
- **Mise à jour de `docs/CURRENTS.md`** : dès qu'une modification change l'état du projet (tâche terminée, nouvelle tâche, travail en cours, changement de procédure pour reprendre le projet), mettre à jour `docs/CURRENTS.md` dans la foulée, sans attendre la fin de la session. Ne pas le modifier si rien n'a changé dans son contenu. Mettre aussi à jour la date « Dernière mise à jour ».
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
