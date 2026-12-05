# Évaluation : Responsive Web Design (projet individuel)

Condensé des modalités du sujet. En cas de doute, la page Notion de l'enseignant fait foi.
Rendu : **dimanche 20 décembre 2026, 23h59**.

## Objectif

Concevoir, réaliser et mettre en production une application web responsive (mobile, tablette, desktop) exploitant une API publique, pour un public précis et une tâche identifiable (consulter, rechercher, comparer, suivre).

## Règles pour l'agent : usage de l'IA

L'IA générative est autorisée, à condition d'être documentée dans `AI_LOG.md`.

- AVANT tout usage significatif (composant, mise en page, logique d'appel API, débogage non trivial), demander à l'étudiant sa spécification. Ne pas coder tant qu'elle n'est pas écrite.
- La spécification contient : objectif, comportement sur petit / moyen / grand écran, justification des seuils, contraintes (accessibilité, performance, sémantique, typage), critères d'acceptation.
- APRÈS la génération, proposer de compléter l'entrée de `AI_LOG.md`.
- Ne jamais inventer une spécification après coup, un test non réalisé ou un score d'audit.
- L'étudiant décide de ce qui est conservé, corrigé ou rejeté, et le justifie.
- Expliquer le code produit : l'étudiant doit pouvoir le commenter ou le modifier en direct à la soutenance.
- Les simples questions de syntaxe n'ont pas à être journalisées.
- Minimum : 3 entrées.

### Modèle d'entrée

```markdown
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

### 4. Vérification
- [ ] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [ ] `npm run build` sans erreur
```

## Stack imposée

- Next.js (App Router) depuis le starter officiel TypeScript
- TypeScript, aucun `any` sur les réponses d'API
- Un seul framework CSS : Bootstrap (ou react-bootstrap) OU Tailwind CSS v4
- `fetch()` (Axios toléré)
- Hébergement Vercel

## API

- Publique, sans authentification complexe (clé gratuite acceptée, OAuth exclu)
- Conditions d'utilisation et quotas compatibles
- Open-Meteo et le thème météo sont exclus
- Ne pas recopier l'application de démonstration du TD

## Exigences obligatoires (recevabilité)

- [ ] Mise en page qui change réellement de structure sur au moins 2 types de supports (SM / MD / LG)
- [ ] Au moins 3 endpoints d'une même API appelés et exploités
- [ ] Au moins 2 routes
- [ ] Réponses d'API typées
- [ ] Clé d'API côté serveur uniquement ; `.env.local` et `node_modules` non versionnés
- [ ] `.env.example` fourni si clé (ajouter `!.env.example` au `.gitignore`)
- [ ] `npm run build` sans erreur
- [ ] Déploiement Vercel public
- [ ] `AI_LOG.md` à la racine, 3 entrées minimum

## Valorisé

- Route dynamique de détail (`/element/[id]`)
- `loading.tsx`, `error.tsx`
- Historique Git montrant « données simulées puis API réelle »
- Lighthouse mobile ≥ 85 dans chaque catégorie
- Points de rupture fondés sur le contenu, justifiés dans le README

## Démarche

1. **Cadrage** : choisir et tester l'API ; fiche de cadrage en première section du README (nom, objectif, public, endpoints, parcours principal) ; maquettes mobile-first (petit et grand écran) ; choix justifié du framework CSS.
2. **Développement** : types issus de réponses réelles ; services dans `lib/` ; composants avec données simulées puis API réelle ; `AI_LOG.md` au fil de l'eau ; builds et commits réguliers.
3. **Finalisation** : responsive et accessibilité ; audits Lighthouse et EcoIndex sur la version compilée ; déploiement ; README et captures.

## Contrôles

- [ ] Aucun défilement horizontal de 320 à 1920px, sans `overflow-x: hidden`
- [ ] Utilisable avec agrandissement à 200 %
- [ ] Navigation clavier complète (Tab, Entrée, Échap), focus visible
- [ ] Menu mobile tactile, cibles d'au moins 44px
- [ ] Images dimensionnées, `alt` pertinents, contrastes suffisants
- [ ] États chargement, erreur et « aucun résultat »
- [ ] Test sur appareil réel
- [ ] Scores Lighthouse (mobile) et EcoIndex relevés

## README.md attendu

Présentation (objet, finalité, public), stack et justification CSS, lancement du projet, architecture (routes, composants, services, types), endpoints avec liens de documentation, points de rupture justifiés, captures mobile / tablette / desktop, scores des audits, URL en ligne.

## Barème (/20)

| Critère | Points |
| --- | --- |
| Responsive Design et ergonomie | 6 |
| Intégration API et logique Next.js (services, serveur/client, cache, erreurs, routes) | 5 |
| Qualité du code et TypeScript (typage, organisation, réutilisation, lint) | 3 |
| Accessibilité, performance, éco-conception | 3 |
| Démarche (`AI_LOG.md`, README, historique Git) | 3 |

Bonus (3 points maximum) : UI/UX (+1), intégration API (+0,5), code propre (+0,5), prix du public (+1).

## Soutenance (condition de validation)

Démonstration en ligne du mobile au desktop, présentation d'une ou deux entrées de `AI_LOG.md`, échange sur les choix techniques avec possible modification du code en direct.

## Rendu

Mail à l'enseignant (adresse sur la page Notion), objet `[B2DEV - RWD] NOM Prénom`, avec le lien du dépôt GitHub (public à la date limite) et l'URL Vercel. Les commits postérieurs ne comptent pas.
