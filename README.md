# FailleGuessr

Application web responsive autour de la localisation d’événements de parties de League of Legends.

## Stack technique

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Déploiement prévu sur Vercel

## Lancement local

Prérequis : Node.js 20.9 ou supérieur et npm.

```powershell
npm install
npm run dev
```

Ouvrir ensuite http://localhost:3000.

## Commandes

- `npm run dev` : serveur de développement
- `npm run lint` : vérification ESLint
- `npm run build` : compilation de production
- `npm run start` : lancement de la version compilée

## Structure

- `app/` : routes et styles globaux
- `components/` : composants d’interface
- `lib/` : logique et services partagés
- `data/snapshots/` : profils et événements simulés, importés au build

## Données de démonstration

La page d’accueil propose deux profils fictifs de région EUW. Leurs événements simulés permettent de parcourir les choix « mort » et « kill » sans clé ni appel à l’API Riot. Seuls ces profils possèdent des données dans cette version ; un autre Riot ID affiche un message et des liens vers les démos.

Les données sont dans `data/snapshots/` et leurs types de domaine dans `lib/types.ts`. Elles ne représentent pas des parties réelles. La carte et la manche interactive restent à implémenter.

La future clé Riot devra rester dans `.env.local` et ne jamais être publiée.
