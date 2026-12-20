# AI_LOG

> Brouillon factuel préparé après les tâches à partir des demandes et des vérifications consignées. Les spécifications ci-dessous sont des récapitulatifs ; elles ne prétendent pas avoir été rédigées avant les prompts.

## 1. Carte officielle Data Dragon

### 1. Spécification

- Utiliser la vignette officielle Data Dragon comme carte principale.
- Garder le zoom, le déplacement et le placement du repère utilisables à la souris, au toucher et au clavier.
- Présenter les SVG comme des alternatives originales, sans les confondre avec la vraie géographie.
- Garder la carte utilisable sur téléphone, tablette et ordinateur, sans défilement horizontal.

### 2. Prompt

> « honnetement je prefererais la gvignette officielle data dragon »

### 3. Analyse du résultat

| Décision | Résultat et justification |
| --- | --- |
| Conservé | La vignette Data Dragon map 11 est la carte principale ; le zoom, le déplacement et le repère servent à explorer et répondre. |
| Corrigé | La page précise qu’il s’agit d’une vue tactique du dessus, et non d’une capture du terrain en jeu. |
| Rejeté | La récupération ou la copie d’une carte tierce : les SVG restent des concepts originaux et distincts. |

### 4. Vérification

- `npm run build` et `npm run lint` ont réussi lors de la mise en place de la carte.
- Les commandes de zoom, le déplacement, le placement du repère et les commandes clavier ont été vérifiés dans le navigateur.
- Les largeurs 320, 768 et 1280 px ont été vérifiées sans débordement horizontal.

## 2. Jeu sur les parties Riot réelles

### 1. Spécification

- Retirer les données de démonstration et jouer à partir des parties réelles accessibles avec un Riot ID.
- Garder les modes morts, kills et mixte, les indices, le score et le récapitulatif.
- Garder la clé Riot côté serveur et afficher clairement les erreurs de l’API ; ne pas exposer la clé au navigateur.

### 2. Prompt

> « maintenant je te laisse finir completement le projet en enlevant completement les données démo et les vrais chemins, dis moi d'abord si tu as d'autres questions et aussi je te fournis la clé dans .env.local, par ailleurs fais des commits regulierement »

### 3. Analyse du résultat

| Décision | Résultat et justification |
| --- | --- |
| Conservé | Account-V1 et Match-V5 alimentent le profil, les parties récentes, les événements, les manches et la revue de match. |
| Corrigé | Les appels Riot et la clé restent côté serveur ; les erreurs de configuration ou de requête sont explicites. |
| Rejeté | Les snapshots fictifs et le repli silencieux vers des données de démonstration, conformément à la demande de données réelles uniquement. |

### 4. Vérification

- `npm run lint` et `npm run build` ont réussi.
- Le parcours navigateur d’erreur API a été contrôlé.
- Aucun parcours complet avec un Riot ID réel n’a été confirmé pendant ces vérifications.
- La clé locale n’a pas été ouverte ni ajoutée à Git.

## 3. Style, textes visibles et procédure de clé

### 1. Spécification

- Harmoniser les pages avec Tailwind CSS v4, en écrivant les styles dans les `className` des composants TypeScript/TSX.
- Raccourcir les textes qui semblent artificiellement explicatifs, sans retirer les informations utiles, les limites de la carte ou la mention légale Riot.
- Garder une mise en page responsive et accessible, avec les largeurs de contrôle 320, 768 et 1280 px.
- Expliquer dans le README comment le correcteur peut créer sa propre clé Riot juste avant de tester, puisque la clé de développement expire sous 24 heures.

### 2. Prompt

> « ok maintenant je te laisse t'occuper du css et enlever les commentaires sur le sitequi font trop ia »
>
> « le css est a faire avec typescript »
>
> « il faut par ailleurs que tu expliques dans le readme au correcteur comment créer une clé riot car je ne sais pas quand il va corriger mon projet vu qu'elle expire en 24 heures »

### 3. Analyse du résultat

| Décision | Résultat et justification |
| --- | --- |
| Conservé | Tailwind dans les composants TypeScript, la palette verte existante, les commandes clavier de la carte et la mention légale Riot. |
| Corrigé | Les panneaux, titres, boutons et cartes ont été harmonisés ; les paragraphes redondants ont été raccourcis. Le formulaire précise le format du Riot ID. |
| Conservé | Le README indique que la clé expire après 24 h, décrit la connexion au portail Riot et le renouvellement juste avant la correction. |
| Rejeté | Les explications répétées sur l’implémentation technique dans l’interface ; la limite réelle de la vignette reste signalée. |

### 4. Vérification

- `npm run lint`, `npm run build` et `git diff --check` ont réussi.
- Les pages d’accueil et de carte ont été contrôlées à 320, 768 et 1280 px ; aucun défilement horizontal n’a été détecté.
- Le placement au clavier a été vérifié avec les flèches et Entrée ; l’annonce du repère est présente.
- Un contrôle avec un zoom de page à 200 % n’a pas révélé de débordement horizontal.

## 4. Thème inspiré de League of Legends et des jeux de devinette

### 1. Spécification

- Donner à FailleGuessr une identité plus proche des interfaces de League of Legends et de jeux comme LoLdle ou LoLGuessr.
- Utiliser un fond bleu nuit, des surfaces contrastées, des détails dorés et le turquoise pour les actions et repères.
- Appliquer ce thème à l’accueil, aux pages de jeu et de match, à la carte, ainsi qu’aux états de chargement et d’erreur.
- Garder les styles dans Tailwind et les composants TypeScript/TSX, préserver le clavier, le responsive et la lisibilité.
- S’inspirer des conventions visuelles sans reprendre les logos ou assets de ces sites.

### 2. Prompt

> « pour le css base toi sur le theme de lol mais encore loldle lolguessr etc »

### 3. Analyse du résultat

| Décision | Résultat et justification |
| --- | --- |
| Conservé | Les fonds bleu nuit, les accents or et turquoise, les cartes de jeu contrastées et les titres à empattement donnent une identité plus proche des références. |
| Corrigé | Les couleurs et états visuels sont cohérents jusque dans les formulaires, la carte, les erreurs, les résultats et le pied de page. |
| Rejeté | La reprise de logos, polices propriétaires ou autres assets des sites de référence ; seuls les codes visuels généraux sont adaptés. |

### 4. Vérification

- `npm run lint`, `npm run build` et `git diff --check` ont réussi.
- Accueil et page carte vérifiés aux largeurs 320, 768, 1024 et 1280 px ; pas de défilement horizontal.
- Contrôle visuel sur mobile et desktop ; placement du repère au clavier et annonce accessible vérifiés.
- Contrôle de mise à l’échelle à 200 % effectué sur la page carte.
