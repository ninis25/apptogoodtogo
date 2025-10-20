# Spec 002 — Découverte (Liste + Carte)
US:
- En tant que client, je vois des paniers proches en liste et carte.

AC:
- Permission expo-location demandée correctement.
- Liste tri distance→prix→stock (ordre par défaut), rayon par défaut 5 km (slider 1–10 km).
- Map markers ; filtre rayon ; indicateur "stale" si données offline.
- Pull-to-refresh + cache (React Query).
- Fallback si géoloc refusée: champ recherche ville avec preset "Casablanca".
- Carte: clustering activé; pan/zoom debounce 250 ms.

Tâches:
- features/merchants + features/baskets: hooks useNearby*()
- Screens: HomeListScreen, HomeMapScreen
- Composants: BasketCard, MerchantPin
- lib/location.ts ; react-native-maps setup
- Tests: hooks (mock API), render liste
- Tri et filtres: implémenter ordre distance→prix→stock côté client (et côté serveur si supporté).
- Offline: React Query persist + badge "stale" sur UI si cache.
- Recherche fallback: input ville + preset Casablanca → requêtes par ville si pas de coords.
- Map: intégrer clustering et debounce 250ms sur viewport change.

Dépendances:
- Spec 010 (Offline) pour persistance cache.

Risques:
- Permissions refusées: s'assurer du fallback fluide.
- Performance map: clustering et debounce indispensables.

Tests à écrire:
- E2E: refus géoloc → recherche Casablanca → liste rendue.
- Integration: tri stable; badge stale lorsque offline.
