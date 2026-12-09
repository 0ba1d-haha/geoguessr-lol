# FailleGuessr — le GeoGuessr des morts et des kills de League of Legends

> Nom provisoire. Document destiné à un assistant IA local (et à l'étudiant) pour construire le projet.
> Langue de l'interface et du texte : **français**. Le code et les noms de fichiers peuvent être en anglais.
> **Périmètre volontairement réduit** : uniquement le jeu de localisation. Pas de tribunal, pas de verdicts, pas d'avocat (voir section 3).

---

## 0. Instructions pour l'assistant IA

- Travaille **par petites étapes**, dans l'ordre de la section 14. Ne passe pas à l'étape suivante tant que `npm run build` échoue.
- **Aucun `any`** en TypeScript. Types dérivés de vraies réponses de l'API (section 7).
- **Aucun secret dans le code ni dans Git.** La clé Riot n'est lue que côté serveur, via `process.env.RIOT_API_KEY`.
- Avant d'utiliser une fonctionnalité de Next.js (cache, `"use cache"`, `cacheLife`, `generateStaticParams`, params asynchrones, `searchParams`…), **vérifie la documentation de la version installée** : l'API change selon les versions.
- Privilégie les **composants serveur**. N'utilise `"use client"` que pour ce qui est réellement interactif (la manche de jeu, la carte cliquable).
- Chaque composant : HTML sémantique, `alt` pertinents, cibles tactiles d'au moins 44 px, focus visible, utilisable au clavier.
- **`AI_LOG.md` appartient à l'étudiant.** C'est son journal personnel, noté dans la partie « Démarche ». Tu n'écris, ne complètes, ne reformules et ne modifies jamais ce fichier, même si on te le demande à la légère. Tu peux seulement lui rappeler quand une entrée serait pertinente (section 12).
- **Méthode de travail pour chaque tâche significative** (composant, mise en page, logique d'appel d'API, débogage non trivial) :
  1. L'étudiant te donne **sa spécification écrite d'abord** (objectif, comportement responsive petit/moyen/grand écran avec justification des seuils, contraintes, critères d'acceptation). Travaille à partir d'elle, sans la réécrire.
  2. Si cette spécification est incomplète ou contradictoire, **dis-le au lieu de combler les trous seul**.
  3. Présente ta réponse en **éléments distincts** (structure, choix techniques, points d'accessibilité, hypothèses) pour que l'étudiant puisse décider de chacun : conservé, corrigé ou rejeté.
  4. Indique comment tester ce que tu as produit (largeurs 320, 768 et 1280 px, clavier, zoom 200 %, `npm run build`).
  5. Signale toute proposition qui contredit la section 11 (par exemple un `div` cliquable à la place d'un `button`) avant que l'étudiant ne la garde.
- Quand un choix est marqué **« À DÉCIDER »**, demande à l'étudiant au lieu de trancher.
- Fais des commits petits et explicites (`feat:`, `fix:`, `docs:`) : l'historique Git est lu par l'examinateur.
- **La même logique de jeu doit tourner en mode démo et en mode live** (section 8). Seule la source des données change.
- **Ne rajoute pas de fonctionnalité hors périmètre** (section 3) sans l'accord de l'étudiant.

---

## 1. Contexte et contraintes du sujet (module RWD, B2 Dev)

Projet **individuel** : application web responsive exploitant une **API publique**, mise en production.

**Exigences éliminatoires**
- Responsive conditionnel sur **au moins 2 types de supports** (SM / MD / LG) : la mise en page change réellement de structure.
- **Au moins 3 endpoints** d'une même API appelés et exploités (3 `GET` suffisent).
- **Au moins 2 routes** de navigation.
- Réponses de l'API **typées**, aucun `any`.
- Clé d'API **côté serveur uniquement** ; `.env.local` et `node_modules` non versionnés ; **`.env.example` fourni** (et versionné : ajouter `!.env.example` au `.gitignore`).
- `npm run build` sans erreur.
- Déployé sur **Vercel**, accessible publiquement.
- `AI_LOG.md` avec au moins 3 entrées.
- Dépôt GitHub **public** à la date limite ; les commits postérieurs ne comptent pas.

**Interdit** : Open-Meteo et tout sujet météo.

**Stack imposée**
- Next.js (App Router), créé à partir du **starter officiel TypeScript**
- TypeScript
- **Un seul** framework CSS : Tailwind CSS v4 **ou** Bootstrap — **À DÉCIDER** (justifier le choix dans le README du dépôt)
- `fetch()` pour les données
- Hébergement Vercel

**Barème (20 points)**
| Critère | Points |
| --- | --- |
| Responsive et ergonomie (mobile-first, vrais changements de structure, points de rupture fondés sur le contenu et justifiés, aucun défilement horizontal de 320 à 1920 px) | 6 |
| Intégration API et logique Next.js (3 endpoints exploités, couche de service dans `lib/`, serveur/client justifiés, cache, erreurs et chargement, routes) | 5 |
| Qualité du code et TypeScript | 3 |
| Accessibilité, performance, éco-conception (Lighthouse mobile ≥ 85 recommandé, EcoIndex) | 3 |
| Démarche (`AI_LOG.md`, README complet, historique Git régulier) | 3 |

**Recommandé (valorisé)** : page de détail sur route dynamique, `loading.tsx` et `error.tsx`, démarche « données simulées puis API réelle » visible dans l'historique Git.

---

## 2. Le projet en bref

**Idée** : comme GeoGuessr, mais sur la Faille de l'invocateur. Le site prend des **événements réels** de tes dernières parties (une de tes **morts** ou un de tes **kills**) et te demande **où ça s'est passé**. Tu places ta réponse sur la carte ; le site révèle la vraie position, mesure l'écart et donne un score.

**Public visé** : joueurs de LoL qui veulent mieux connaître les zones où ils meurent ou tuent, en s'amusant, sans regarder de replays.

**Tâche de l'utilisateur** : s'entraîner à situer des événements de ses propres parties (consulter, deviner, comparer ses scores).

**Modes**
- **Mes morts** : où suis-je mort ?
- **Mes kills** : où ai-je tué ?
- **Mixte** : un mélange des deux.

**Une partie** : 5 manches (moins s'il n'y a pas assez d'événements). Score maximal 5 000 par manche.

---

## 3. Périmètre

**Dans le périmètre**
- Saisie d'un Riot ID ou choix d'un joueur de démonstration
- Les trois modes de jeu, les manches, le score, le récapitulatif de fin de partie
- Indices progressifs
- Carte SVG, mode clic **et** mode clavier
- Page « Revoir une partie » : tous les événements d'un match sur la carte
- Mode démo complet sur snapshots

**Hors périmètre (ne pas implémenter sans accord de l'étudiant)**
- Tribunal, verdicts, peines, avocat, circonstances atténuantes
- Crédibilité du témoin, qualification des morts (« solo », « précoce »…)
- Comptes utilisateurs, base de données, classement partagé entre visiteurs

**Bonus seulement si tout le reste est fini et testé**
- Page de statistiques : heatmap de tes morts et de tes kills par zone
- Meilleur score conservé dans `localStorage`
- Partie partageable par URL (graine aléatoire dans l'adresse)

---

## 4. Comment le projet sera corrigé (important)

**Il n'y a pas de soutenance.** L'examinateur a trois entrées, qu'il utilisera toutes :
1. **Lire le dépôt** : historique Git, README, `AI_LOG.md`, structure du code, types.
2. **Le lancer en local** avec sa propre clé de développement Riot (valable 24 h), qu'il mettra dans son `.env.local`.
3. **Ouvrir l'URL Vercel**, qui tourne en mode démo (aucune clé en ligne).

Conséquences, à respecter à chaque étape :
- Le **README** et `AI_LOG.md` doivent **se suffire à eux-mêmes** : personne ne les commentera à l'oral.
- Le **mode démo** doit offrir un **parcours complet** (les trois modes, une partie entière, le récapitulatif, « Revoir une partie »).
- Local et Vercel doivent être **le même produit**, avec des sources de données différentes.
- Le lancement local doit être **reproductible à la lettre** à partir du README.

---

## 5. Parcours utilisateur

1. **Accueil** : saisie du Riot ID, ou choix d'un joueur de démonstration.
2. **Tableau de bord du joueur** : choix du mode (morts, kills, mixte) et liste des parties récentes.
3. **Manche** : le site affiche le contexte (champion joué, minute, indices disponibles). Le joueur place sa réponse (clic ou clavier) et valide.
4. **Résultat de la manche** : vraie position, ligne entre les deux points, distance, score.
5. Après 5 manches : **récapitulatif** (score total, détail par manche, bouton « Rejouer »).
6. Depuis le récapitulatif ou le tableau de bord : **Revoir une partie**, avec tous les événements d'un match sur la carte.

---

## 6. Routes et architecture

| Route | Rôle | Rendu |
| --- | --- | --- |
| `/` | Accueil, saisie du Riot ID, **liens directs vers les joueurs de démo** | Serveur + formulaire |
| `/joueur/[riotId]` | Tableau de bord : choix du mode, parties récentes | Serveur (route dynamique) |
| `/joueur/[riotId]/jouer/[mode]` | La partie en 5 manches (`mode` = `morts`, `kills` ou `mixte`) | Serveur pour le tirage des événements, **client** pour le jeu |
| `/match/[matchId]` | Revoir une partie : événements sur la carte et tableau équivalent | Serveur (route dynamique) |
| `/stats/[riotId]` | Heatmap par zone (**bonus**) | Serveur |

Le `riotId` dans l'URL s'écrit sous une forme sûre (par exemple `pseudo-tag`). Les joueurs de démo ont des identifiants lisibles (`demo-1`, `demo-2`…).

Chaque dossier de route dynamique a un `loading.tsx` et un `error.tsx`. Prévoir aussi les états « aucun résultat » (Riot ID inconnu, aucune partie récente, aucun événement du type demandé, Riot ID absent des snapshots en mode démo).

```
app/
  layout.tsx
  page.tsx
  joueur/[riotId]/page.tsx
  joueur/[riotId]/jouer/[mode]/page.tsx
  match/[matchId]/page.tsx
  stats/[riotId]/page.tsx             (bonus)
  (loading.tsx et error.tsx dans chaque dossier dynamique)
components/
  CarteFaille.tsx        carte SVG (lecture seule ou mode réponse)
  Manche.tsx             une manche de jeu (client)
  PanneauIndices.tsx
  ResultatManche.tsx
  Recapitulatif.tsx
  TableEvenements.tsx    équivalent textuel de la carte (lecteurs d'écran)
  BandeauSource.tsx      « données en direct » / « mode démo »
lib/
  riot.ts                client Riot + repli sur snapshots
  snapshots.ts           import des JSON de démo
  types.ts               types des réponses et du domaine
  evenements.ts          extraction des morts et kills depuis une timeline
  coords.ts              conversion des positions du jeu vers la carte
  zones.ts               zones nommées de la carte
  score.ts               distance et score
  indices.ts             construction des indices d'une manche
data/
  snapshots/             JSON de parties réelles (mode démo)
.env.example
```

Un **seul composant `CarteFaille`** sert aux trois usages : mode réponse (le joueur place un point), résultat (vraie position et réponse) et lecture seule (« Revoir une partie »). Une seule conversion de coordonnées, un seul jeu de types.

---

## 7. Données : Riot API

**Authentification** : en-tête `X-Riot-Token: <clé>`, appels **serveur uniquement**.

**Routage** : régional (`europe`) pour `account-v1` et `match-v5`.

**Endpoints utilisés** (tous `GET`)
| Usage | Chemin |
| --- | --- |
| Riot ID vers PUUID | `/riot/account/v1/accounts/by-riot-id/{gameName}/{tagLine}` |
| Liste des matchs | `/lol/match/v5/matches/by-puuid/{puuid}/ids` |
| Détail d'un match | `/lol/match/v5/matches/{matchId}` |
| Timeline d'un match | `/lol/match/v5/matches/{matchId}/timeline` |

Data Dragon (sans clé) : icônes de champions, version dans `https://ddragon.leagueoflegends.com/api/versions.json` (ne jamais écrire la version en dur).

**Extraction des événements (`evenements.ts`)**
- Dans la timeline : `info.frames[].events[]` avec `type: "CHAMPION_KILL"`, qui contient `timestamp`, `position {x, y}`, `killerId`, `victimId`, `assistingParticipantIds`.
- Identifier le joueur : relier son PUUID à son `participantId` (via le détail du match, et la liste des participants de la timeline si elle est disponible : **à vérifier sur de vraies réponses**).
- **Mort** : `victimId` = `participantId` du joueur. **Kill** : `killerId` = `participantId` du joueur. La position de l'événement est celle de la victime.
- Pour les indices, le détail du match donne les champions de chaque participant, et `participantFrames` les positions et l'or **à chaque minute** (donc approximatives par rapport à l'instant exact de l'événement).

**À faire avant de typer** : récupérer de vraies réponses (avec la clé locale de l'étudiant), les enregistrer, puis écrire les interfaces dans `lib/types.ts` **uniquement pour les champs utilisés**. Vérifier les noms de champs réels sur ces réponses plutôt que de se fier à cette spécification.

**Limites de débit (clé de développement)** : environ 20 requêtes par seconde et 100 requêtes toutes les 2 minutes. Conséquences :
- Constituer le tirage avec les **5 dernières parties** au plus (environ 12 appels : compte, liste, 5 détails, 5 timelines).
- Ne rien charger pour toute une liste : uniquement ce qui sert à la partie en cours.
- Mettre en cache les matchs terminés (ils ne changent plus) : rejouer ne doit pas refaire d'appels.

---

## 8. Clé, modes de données et cohérence

**Règles de Riot** : une clé de développement expire toutes les 24 h et ne doit pas servir à un produit public ; une clé personnelle est interdite pour un usage public. Vérifier les conditions actuelles sur developer.riotgames.com.

**Décision prise**
- **Développement** : clé de l'étudiant dans `.env.local`, pour construire, tester et **générer les snapshots**.
- **Site Vercel** : aucune clé, **mode démo** sur les snapshots, avec bandeau explicite.
- **Correction locale** : l'examinateur place sa clé de 24 h dans son `.env.local`. **Aucune saisie de clé dans l'interface.**

**Comportement de `lib/riot.ts`**
1. Pas de clé : snapshots.
2. Clé présente : appels réels.
3. Réponse 403 (clé expirée ou invalide) ou 429 (quota) : repli sur les snapshots, avec un message clair (« Clé Riot expirée, passage en mode démo »), sans page d'erreur.
4. `BandeauSource` toujours visible : « Source : Riot API en direct » ou « Source : données de démonstration », avec un renvoi vers la section « Lancement du projet » du README pour activer le mode live.
5. Si cache : ne **jamais** passer la clé en argument d'une fonction mise en cache (les arguments entrent dans la clé de cache). Mettre en cache par identifiant de match, et faire l'appel authentifié dans une fonction non cachée.

**Riot ID inconnu en mode démo** : un Riot ID saisi qui n'est pas dans les snapshots ne doit pas produire une erreur. Afficher : « Mode démo : ce Riot ID n'est pas disponible. Essaie un joueur de démonstration », avec des liens directs vers les joueurs de démo.

**Snapshots**
- 5 à 10 parties réelles (match + timeline) dans `data/snapshots/`, rattachées à 2 ou 3 « joueurs de démo », avec **assez de morts et de kills** pour jouer au moins une partie complète dans chaque mode.
- Ne conserver que les champs utilisés (une timeline complète est lourde).
- Les **importer comme modules JSON** (`import`) dans `lib/snapshots.ts`, **pas avec `fs` au runtime** : cela garantit leur présence dans le build déployé sur Vercel.
- **Remplacer les pseudos des autres joueurs** par des noms génériques (« Joueur 2 »…). Aucune clé, aucune autre donnée personnelle.

**`.env.example`** (versionné)
```
RIOT_API_KEY=
```

---

## 9. Le jeu : règles

### 9.1 Tirage des manches
- Le serveur construit le **pool d'événements** (morts, kills ou les deux selon le mode) à partir des parties disponibles, puis en tire **5 au hasard**, de préférence issus de **parties différentes** pour varier.
- S'il y en a moins de 5, jouer autant de manches que possible ; s'il n'y en a aucun, afficher l'état « aucun événement ».
- Les événements des premières secondes ou purement aberrants (positions hors carte) sont écartés.
- Le tirage est fait **côté serveur** et transmis au composant client. Cela expose la bonne réponse dans la page : **c'est assumé pour ce projet** et à mentionner dans le README (limite connue, pas de triche à prévenir).

### 9.2 Une manche
Le joueur voit : le champion qu'il jouait, la minute de l'événement, le type (mort ou kill). Il peut demander des **indices** (section 9.3), place sa réponse, puis valide. Après validation : vraie position, ligne entre les deux points, distance, score, bouton « Manche suivante ».

### 9.3 Indices progressifs (à décider : voir section 13)
Trois indices, révélés dans l'ordre, chacun **réduisant le score maximal de la manche** :
1. **L'adversaire** : le champion qui t'a tué (mort) ou que tu as tué (kill).
2. **Les alliés** : où se trouvaient tes coéquipiers à la minute de l'événement (positions de `participantFrames`, **approximatives**).
3. **Les objectifs** : objectifs encore en vie ou pris peu avant.

### 9.4 Score (`score.ts`)
- **Distance** calculée **en unités de jeu** entre la réponse et la vraie position (théorème de Pythagore, pas en pixels).
- **Score de manche** : décroissance exponentielle avec la distance, maximum 5 000 (par exemple `5000 × exp(-distance / k)`, avec `k` à calibrer pour que « même zone » donne un bon score et « autre côté de la carte » presque rien). Les constantes sont nommées et documentées.
- **Pénalité d'indices** : un pourcentage fixe par indice utilisé.
- Fonctions **pures**, faciles à tester (distance nulle donne le maximum, distance maximale donne presque zéro).

### 9.5 Zones nommées (`zones.ts`)
Une carte découpée en **zones nommées** (voie du haut, voie du milieu, voie du bas, rivière haute, rivière basse, jungle alliée, jungle adverse, base alliée, base adverse…), chaque zone décrite par un rectangle ou un polygone approximatif en coordonnées de jeu. Elles servent à **annoncer** où se trouve le réticule (lecteurs d'écran) et à nommer la vraie position dans le résultat (« tu étais dans la rivière haute »).

### 9.6 Conversion de coordonnées (`coords.ts`)
Les positions du jeu vont d'environ 0 à 15 000 sur chaque axe (**à vérifier sur les données réelles**). Pour l'affichage, convertir vers les dimensions de la carte et **inverser l'axe Y**. Tester avec un événement dont l'emplacement est connu (par exemple une base).

### 9.7 Carte
Privilégier une **carte dessinée en SVG** (rivière, voies, jungles, bases) : légère, accessible, sans question de droits. Si une image officielle est utilisée, vérifier d'abord les conditions d'usage de Riot.

---

## 10. Page « Revoir une partie » (`/match/[matchId]`)

- Carte en **lecture seule** avec tous les événements du joueur dans ce match : morts et kills distingués **par la forme et le libellé**, pas seulement par la couleur.
- Un **tableau équivalent** (minute, type, adversaire, zone) pour les lecteurs d'écran.
- Filtre : morts, kills ou les deux.
- C'est la page qui justifie la **route dynamique** et un usage du détail et de la timeline hors du jeu.

---

## 11. Responsive, accessibilité, sobriété

**Responsive (mobile-first)**
- **Mobile** : la carte occupe toute la largeur, en carré ; le contexte, les indices et les boutons sont dans un panneau en dessous ; menu en burger.
- **Tablette** : carte à gauche, panneau de contexte et d'indices à droite.
- **Desktop** : carte large au centre, contexte et indices à gauche, historique des manches de la partie à droite.
- Les **points de rupture sont justifiés par le contenu** dans le README du dépôt (par exemple « sous X px, la carte et le panneau ne tiennent plus côte à côte sans réduire la carte sous 320 px »).
- Aucun défilement horizontal de 320 à 1920 px, sans `overflow-x: hidden`.

**Accessibilité** (point critique : un clic sur une carte n'est pas utilisable au clavier)
- **Réticule clavier** : la carte est focalisable, les **flèches déplacent le réticule** (petit pas, grand pas avec Maj), **Entrée valide** la réponse. Alternative complète au clic.
- **Annonces** par une zone `aria-live="polite"` : zone survolée par le réticule (« Rivière haute »), résultat de la manche (« Écart de 1 800 unités, score 3 120 »), source des données.
- **Tableau de données** équivalent à la carte des résultats et à « Revoir une partie ».
- Ne pas coder l'information par la seule couleur : la réponse (croix) et la vraie position (cercle) se distinguent par la **forme** et le libellé.
- Contrastes suffisants, focus visible, cibles tactiles d'au moins 44 px, `prefers-reduced-motion` respecté (pas d'animation de la ligne si demandé).
- Agrandissement à 200 % : contenu lisible et utilisable.

**Sobriété**
- Rien chargé pour toute la liste des parties : uniquement ce qui sert à la partie en cours (5 parties au plus).
- Une seule carte SVG, aucune grosse bibliothèque d'animation ni de cartographie.
- JavaScript client limité à la manche de jeu et au formulaire d'accueil.
- Images dimensionnées, `next/image` pour les icônes de champions (autoriser le domaine Data Dragon dans `remotePatterns`).

---

## 12. `AI_LOG.md` : entrées pertinentes (à rédiger par l'étudiant)

Le journal est lu seul par l'examinateur : chaque entrée doit être **compréhensible sans explication orale**.

Format imposé, dans cet ordre : **1. Spécification** (rédigée **avant** le prompt : objectif, comportement responsive petit/moyen/grand écran avec justification des seuils, contraintes, critères d'acceptation), **2. Prompt**, **3. Analyse du résultat** (tableau conservé / corrigé / rejeté, avec justification réelle), **4. Vérification** (protocole de test concret : 320, 768 et 1280 px, clavier, zoom 200 %, `npm run build`…).

Candidats naturels :
1. Conversion de coordonnées (plage, axe Y inversé, vérification sur un point connu)
2. Formule de score et pénalité d'indices (courbe, calibrage de `k`, tests sur plusieurs distances)
3. Extraction des morts et kills depuis la timeline (identification du joueur, cas limites)
4. Carte accessible : réticule clavier et annonces (ce que l'IA propose, ce qui est corrigé)
5. Repli sur snapshots dans `lib/riot.ts` (403, 429, clé absente, tests avec clé invalide)

---

## 13. Décisions à prendre (« À DÉCIDER »)

L'assistant demande ces points à l'étudiant au lieu de trancher :
- Framework CSS : **Tailwind CSS v4 ou Bootstrap**.
- **Indices** : les inclure dès la première version, ou plus tard ? (Plus léger : aucun indice au départ.)
- **Mode Mixte** : le garder ou se limiter à Morts et Kills ? (Plus léger : deux modes.)
- **Réponse par clic libre** dès le départ, ou d'abord par réticule clavier uniquement (plus simple à tester, et déjà accessible) ?

---

## 14. Ordre de construction

1. **Types, `lib/riot.ts`, `lib/snapshots.ts` et snapshots.** Commencer par des **données simulées**, puis brancher l'API réelle (visible dans l'historique Git).
2. **`evenements.ts`, `coords.ts`, `zones.ts`, `score.ts`** : la logique pure, avec des tests rapides sur des cas connus.
3. **Carte SVG en lecture seule** et page **`/match/[matchId]`** : le projet est déjà recevable.
4. **Tableau de bord du joueur** (`/joueur/[riotId]`) et accueil.
5. **La manche** : réticule clavier d'abord, puis clic, puis score et résultat. Puis la partie de 5 manches et le récapitulatif.
6. **Indices**, **mode Mixte** et, si le temps le permet, les bonus (section 3).
7. **Finitions** : responsive, accessibilité, Lighthouse mobile et EcoIndex sur la version compilée (l'URL Vercel), README, déploiement.

---

## 15. README du dépôt (plan imposé par le sujet)

Sections attendues : présentation (objet, finalité, public), stack technique **avec justification du framework CSS**, lancement du projet, architecture (routes, composants, services, types), API (endpoints et liens vers la documentation), responsive (points de rupture justifiés), captures d'écran (mobile, tablette, desktop), audits (Lighthouse mobile et EcoIndex), lien de l'application déployée. Y mentionner aussi la limite connue de la section 9.1 (la réponse est présente dans la page).

**Section « Lancement du projet »**, à rédiger de façon exacte :
1. Générer une clé de développement sur developer.riotgames.com (compte Riot ; **valable 24 h**).
2. Copier `.env.example` en `.env.local` et renseigner `RIOT_API_KEY`.
3. `npm install` puis `npm run dev`, puis ouvrir http://localhost:3000.
4. Sans clé, ou avec une clé expirée, le site fonctionne en **mode démo** sur des données enregistrées (essayer les joueurs de démonstration de la page d'accueil).

Ajouter : version de Node attendue (champ `engines` de `package.json` ou ligne du README) et commit de `package-lock.json`. Rappeler la limite d'environ 100 requêtes toutes les 2 minutes.

---

## 16. Test final avant le rendu

Dans cet ordre :
1. Cloner le dépôt dans un **nouveau dossier**, sans `.env.local`.
2. `npm install`, `npm run build`, `npm run start` : le site fonctionne en mode démo, une partie complète dans chaque mode.
3. Ajouter une clé de développement fraîche dans `.env.local` et relancer : le mode live fonctionne et le bandeau change.
4. Mettre une clé volontairement fausse : bascule en démo avec un message clair, sans page d'erreur.
5. Saisir un Riot ID absent des snapshots en mode démo : message explicite et liens vers les joueurs de démo.
6. Jouer une partie **entièrement au clavier**, puis à 200 % de zoom.
7. Ouvrir l'URL Vercel en navigation privée, sur téléphone et ordinateur : parcours complet, aucun défilement horizontal.
8. Relire le README comme si on ne connaissait pas le projet et le suivre à la lettre.

---

## 17. Définition de « terminé »

- [ ] `npm run build` sans erreur, aucun `any`, lint propre
- [ ] Au moins 3 endpoints Riot réellement exploités, au moins 2 routes, des routes dynamiques
- [ ] `loading.tsx`, `error.tsx` et états « aucun résultat » sur les routes dynamiques
- [ ] Mode démo complet sans clé ; repli propre sur 403 et 429 ; bandeau de source visible ; Riot ID inconnu géré
- [ ] Même logique de jeu en local live, en local démo et sur Vercel
- [ ] Une partie jouable de bout en bout dans chaque mode retenu, avec récapitulatif
- [ ] Responsive vérifié à 320, 768 et 1280 px, sans défilement horizontal
- [ ] Partie jouable **entièrement au clavier**, annonces `aria-live`, tableau équivalent à la carte
- [ ] Lighthouse mobile mesuré (objectif ≥ 85 par catégorie) et EcoIndex relevé sur l'URL déployée
- [ ] `.env.example` versionné ; `.env.local` et `node_modules` ignorés ; aucune clé dans l'historique Git ; `package-lock.json` commité ; pseudos des snapshots anonymisés
- [ ] `README.md` complet, avec lancement local reproductible, captures d'écran et audits
- [ ] `AI_LOG.md` avec au moins 3 entrées au format imposé, compréhensibles sans l'auteur
- [ ] Dépôt public, déployé sur Vercel
- [ ] Mail de rendu : objet `[B2DEV - RWD] NOM Prénom`, liens du dépôt et de l'application, envoyé avant la date limite

**Si une clé est commitée par erreur** : elle est compromise. La supprimer du code ne suffit pas (elle reste dans l'historique) : la révoquer et la régénérer.

---

## 18. Mention légale

Ajouter dans le pied de page : « Ce site n'est pas affilié à Riot Games. Il utilise l'API publique de Riot Games et Data Dragon. »
