# tgg-app

## Démarrer en local

1. Backend (dans `tgg-backend/`):
   - Copier `.env.example` vers `.env`
   - `pnpm i` (ou `npm i`)
   - `pnpm prisma:generate` (ou `npx prisma generate`)
   - `pnpm prisma:migrate` (ou `npx prisma migrate dev --name init`)
   - `pnpm seed` (ou `pnpm prisma:seed`)
   - `pnpm dev` (ou `npm run dev`) → écoute sur `http://localhost:4000`

2. Mobile (dans `tgg-app/`):
   - Copier `.env.example` vers `.env` et ajuster
     - `EXPO_PUBLIC_API_BASE=http://localhost:4000`
   - `pnpm start` (ou `npm start`)

Les variables sont validées via `src/constants/env.ts` (zod). Assurez-vous que l’API base pointe bien sur votre backend local.
