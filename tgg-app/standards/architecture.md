# Architecture
src/
  app/                      # (Expo Router ou screens + navigation)
  components/               # UI partagée (Button, Card, Sheet…)
  features/
    auth/
    merchants/
    baskets/
    reservations/
    payments/
    notifications/
    i18n/
  lib/
    api/axios.ts
    queryClient.ts
    storage/secure.ts
    location.ts
    notifications.ts
  store/                    # Zustand stores
  types/                    # DTO, zod schemas
  constants/                # env, flags, routing
  assets/                   # images, lottie
Principes :
- “Feature first” ; composants transverses dans components/.
- Tous les appels réseau via lib/api/axios.ts (+interceptors).
- Données remotes : React Query ; locales : Zustand.
