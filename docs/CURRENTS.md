# CURRENTS — état du projet

Dernière mise à jour : 2026-12-11 (migration API codée, lint et build OK ; reste les tests de Yann et le complément de l'entrée 1 d'`AI_LOG.md`)

**Objectif : mettre en ligne kokorok pour le devoir de web design** (rendu le 20/12/2026 à 23h59).

Répartition des documents : voir le tableau de `AGENTS.md`. Ici : l'état seulement. Les raisons des choix sont dans `docs/CHOIX_TECHNIQUES.md`, les tests dans `AI_LOG.md`.

## Reprendre le projet

1. `npm install` (si `node_modules` est absent).
2. `npm run dev`, puis ouvrir http://localhost:5173.
3. Avant de coder : lire `AGENTS.md` et les guides de `node_modules/next/dist/docs/` (cette version de Next a des changements cassants).
4. Avant la mise en ligne : `npm run lint` puis `npm run build`.

Branche de travail : `dev`. Les données viennent de l'API (`data/api.ts`) ; le script `script/fetch-items.mts` et `public/data/*.json` ne sont plus utilisés.

## Fait

- Migration de React vers Next.js (partie encyclopédie).
- Slugs dans les URLs, fiche détaillée en composant serveur avec `generateStaticParams`.
- Pages : accueil, « à propos », mentions légales, 404.
- Encyclopédie : choix du jeu, filtre par catégorie, recherche par nom, pagination, fiche détaillée.
- Migration vers l'API Hyrule Compendium (code écrit, non testé par Yann, voir « En cours »).
- `error.tsx` pour l'encyclopédie.
- README rédigé (reste à compléter, voir plus bas).

## En cours

- **Migration vers l'API** : code écrit le 2026-12-11. `npm run lint` : 0 erreur, 3 avertissements `<img>`. `npm run build` : OK (907 pages). Reste :
  - Yann complète l'entrée 1 d'`AI_LOG.md` (prompt, décisions conservé / corrigé / rejeté, tests réels).
  - Tests de Yann dans le navigateur : clavier, rendu des liens (CSS modifiés), message d'erreur, responsive.
  - Écarts connus : la liste est rendue à la demande (lit `searchParams`) ; une fiche inconnue affiche la 404 avec le code HTTP 200. Détail dans `docs/CHOIX_TECHNIQUES.md` §3.
  - Commit séparé « passage à l'API » (historique « données simulées puis API réelle »).
- **Grille responsive en Tailwind** : annulée, à reprendre plus tard sur un autre PC. La spécification et le code à rejouer sont dans `AI_LOG.md`, entrée 2, section 5. Le code actuel est la grille CSS d'origine (5/4/3/2 colonnes, seuils 1100/860/420 px), jamais testée.

## À faire

### Exigences du devoir (voir `docs/EVALUATION.md`)

- [ ] Corriger les exigences non remplies (tableau ci-dessous).
- [ ] Relever les scores Lighthouse (mobile) et EcoIndex sur la version compilée.
- [ ] Compléter le README : URL en ligne, public cible, justification du CSS et des seuils, captures, scores.

#### Exigences obligatoires : état au 2026-12-11

| Exigence | État | Constat |
|---|---|---|
| Mise en page qui change de structure sur au moins 2 supports | ⚠️ à tester | Grille CSS d'origine jamais testée ; grille Tailwind annulée (voir « En cours »). |
| Au moins 3 endpoints d'une même API exploités | ⚠️ 2 sur 3 | `all` et `category` (`data/api.ts`). Le 3e (`entry`) est repoussé : voir `docs/CHOIX_TECHNIQUES.md` §2. |
| Au moins 2 routes | ✅ | `/`, `/about`, `/encyclopedia`, `/encyclopedia/[game]/[slug]`, `/mentions-legales`. |
| Réponses d'API typées | ✅ | `ApiResponse` dans `data/api.ts`. |
| Clé d'API côté serveur, `.env*` et `node_modules` non versionnés | ✅ | Pas de clé ; `.env*` et `/node_modules` sont dans `.gitignore`. Si une clé apparaît : ajouter `.env.example` et `!.env.example` au `.gitignore`. |
| `npm run build` sans erreur | ✅ | Relancé le 2026-12-11. |
| Déploiement Vercel public | ⚠️ | Projet Vercel branché sur `main` (selon Yann), qui ne contient que le commit initial : le site en ligne n'est pas le vrai site. URL à noter ici. |
| `AI_LOG.md`, 3 entrées minimum | ❌ | 2 entrées commencées, aucune terminée. Une 3e est possible avec `next/image`. |

Points valorisés : route dynamique ✅, `loading.tsx` ✅, `error.tsx` ✅, historique « données simulées puis API réelle » ❌ (à faire par le commit séparé), Lighthouse ≥ 85 ❓ (non mesuré), seuils justifiés dans le README ❌.

Autre constat : le sujet demande des services dans `lib/`, le projet utilise `data/`.

### Mise en ligne

- [ ] Fusionner `dev` dans `main` (ou changer la branche de production dans Vercel), puis noter l'URL.
- [ ] Tester le site en ligne : toutes les pages, les fiches des deux jeux, la 404, les images en production.
- [ ] Vérifier le responsive (mobile, tablette, desktop).
- [ ] Vérifier l'accessibilité : contrastes, `alt`, navigation clavier, titres.

### Améliorations techniques

- [ ] Bouton « Back » de la fiche : conserver le jeu et la catégorie (repoussé par Yann le 2026-12-11 ; possible maintenant que le jeu et la catégorie sont dans l'adresse).
- [ ] SEO : suivre la liste de `docs/SEO.md`.
- [ ] Supprimer le code commenté (`allItems`) dans `script/fetch-items.mts`.
- [ ] `next/image` (en réserve, Yann décidera) : voir `docs/CHOIX_TECHNIQUES.md` §5. Si gardé, ce sera la 3e entrée d'`AI_LOG.md`, avec sa spécification écrite par Yann avant le code.

### Plus tard (hors devoir)

- [ ] Fonctionnalités d'échange et de partage de créations (annoncées « à venir » sur le site).

## Points d'attention

- `public/data/*.json` est versionné mais plus lu : relancer le script de fetch change ces fichiers.
- Le bloc `nextjs-agent-rules` d'`AGENTS.md` est régénéré par `next dev` : ne pas le modifier.
