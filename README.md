# FailleGuessr

Squelette d’une application web responsive autour de la localisation d’événements de parties de League of Legends. Les fonctionnalités seront définies avant leur implémentation.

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
- `data/snapshots/` : emplacement réservé aux données de démonstration

La clé Riot, lorsqu’elle sera nécessaire, devra rester dans `.env.local` et ne jamais être publiée.
