# Spec 010 — Offline Cache
AC:
- Dernière liste de paniers accessible hors-ligne.
- Indicateur offline sur UI.
- TTL cache 10 min, invalidations ciblées.
- Queries persistées: listes, détails paniers, réservations.
- Badge "stale" si données > TTL.

Tâches:
- React Query persist (expo-file-system)
- NetInfo pour statut réseau
- Tests: cache restore
- TTL + invalidation: mettre en place stratégie (staleTime/cacheTime) et purge.
- Marquage UI des données "stale".

Tests à écrire:
- E2E: restart hors-ligne → listes/détails/réservations accessibles; badge stale.
