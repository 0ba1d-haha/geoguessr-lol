# FailleGuessr

Application web responsive pour retrouver les emplacements des morts et des éliminations d’un joueur dans ses parties récentes de League of Legends.

## Fonctionnalités

- Recherche d’un joueur avec son Riot ID (`pseudo#tag`).
- Chargement des cinq dernières parties, des timelines et des événements sur Summoner’s Rift.
- Modes morts, kills et mixte ; jusqu’à cinq manches tirées au sort.
- Réponse sur la vignette officielle Data Dragon : zoom, déplacement, commandes clavier et placement au toucher.
- Trois indices progressifs, distance, score par manche et récapitulatif.
- Page de révision d’une partie avec les événements sur la carte et une liste accessible.
- Aucune donnée fictive ni mode démo. L’API Riot est requise pour le jeu.

La carte `map11` de Data Dragon représente la disposition de la Faille vue du dessus, pas le terrain jouable. La conversion linéaire entre les coordonnées de jeu et la vignette est approximative ; les scores doivent être interprétés comme indicatifs, en particulier près des bords de la carte.

## Stack

- Next.js App Router, React et TypeScript strict.
- Tailwind CSS v4 pour le style responsive.
- Riot Games API côté serveur uniquement.
- Exécution locale pour la correction.

## Lancement local

Prérequis : Node.js 20.9 ou supérieur et npm.

1. Ouvre le [portail développeur Riot](https://developer.riotgames.com/) et connecte-toi avec un compte Riot. Le portail crée une clé de développement pour ce compte ; consulte le [guide du portail](https://developer.riotgames.com/docs/portal) si besoin.
2. Copie la clé affichée dans le portail. Elle expire au bout de 24 heures. Pour corriger le projet, crée ou renouvelle ta propre clé juste avant le test ; n’utilise pas une clé transmise par l’étudiant.
3. Dans le dossier du projet, copie `.env.example` vers `.env.local` et ajoute la clé :

```env
RIOT_API_KEY=ta-cle-de-developpement
```

Ne partage pas ce fichier et ne le committe pas. Si la clé a expiré, génère-en une nouvelle dans le portail, remplace sa valeur dans `.env.local`, puis redémarre le serveur.

4. Installe les dépendances et démarre l’application :

```powershell
npm install
npm run dev
```

Ouvre http://localhost:3000.

Les pages de profil et de jeu nécessitent une clé valide. Sans clé, ou avec une clé expirée, elles affichent une erreur explicite ; elles ne basculent pas vers des données de démonstration.

## Commandes

- `npm run dev` : serveur local
- `npm run lint` : ESLint
- `npm run build` : compilation de production et vérification TypeScript
- `npm run start` : lancer le build de production

## Structure

- `app/` : accueil, profil, jeu et revue d’une partie
- `components/` : formulaire Riot ID, carte interactive et session de jeu
- `lib/riot.ts` : appels Riot côté serveur, validation des réponses et extraction des événements
- `lib/map-coordinates.ts` : transformation des coordonnées et calcul du score
- `lib/types.ts` : types de domaine
- `public/maps/` : vignette Data Dragon de Summoner’s Rift

## API Riot utilisée

Les appels Match-V5 utilisent le routage régional `europe`. La clé est lue uniquement dans `lib/riot.ts` côté serveur et n’est jamais transmise au navigateur.

1. Account-V1 : Riot ID vers PUUID — `GET /riot/account/v1/accounts/by-riot-id/{gameName}/{tagLine}`
2. Match-V5 : identifiants des cinq derniers matchs — `GET /lol/match/v5/matches/by-puuid/{puuid}/ids`
3. Match-V5 : détail du match — `GET /lol/match/v5/matches/{matchId}`
4. Match-V5 : événements de la timeline — `GET /lol/match/v5/matches/{matchId}/timeline`

Les matchs hors Summoner’s Rift sont filtrés. Les réponses sont gardées en mémoire deux minutes pour limiter les appels répétés ; le cache est local au processus serveur. Une recherche peut faire jusqu’à douze requêtes si les cinq derniers matchs sont tous sur la Faille. Respecte les limites de Riot (environ 100 requêtes toutes les deux minutes pour une clé de développement) et attends en cas de réponse 429.

## Correction en local

Aucune mise en ligne Vercel n’est prévue pour la correction. Le correcteur crée sa propre clé de développement Riot et la place dans `.env.local`, à la racine du projet, en suivant les étapes de « Lancement local » ci-dessus. Cette clé expire après 24 heures et doit être créée juste avant le test ; ne pas utiliser une clé fournie par l’étudiant ni la partager ou la committer.

Une clé de développement est réservée aux tests locaux, pas à un site public. Une publication publique nécessiterait un produit enregistré et une clé de production approuvée par Riot ; voir les [politiques développeur Riot](https://support-developer.riotgames.com/hc/en-us/articles/22698591841939-General-Policies).

## Confidentialité et limites

- Ne saisis que ton propre Riot ID ou un identifiant dont tu es autorisé à consulter les parties.
- Les données de compte et de match sont demandées à Riot à la demande ; aucune base utilisateur ni persistance de résultat n’est mise en place.
- Les coordonnées `x`/`y` des événements sont comparées à une conversion proportionnelle de la vignette Data Dragon. Cette transformation est à valider avec des points de repère connus avant d’interpréter un score comme une mesure exacte.
- L’application n’est pas affiliée à Riot Games. Les règles d’utilisation des assets Riot et les éventuelles obligations d’enregistrement s’appliquent.
