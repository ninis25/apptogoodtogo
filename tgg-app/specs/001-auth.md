# Spec 001 — Auth (email/password)
US:
- En tant qu’utilisateur, je crée un compte et me connecte.
- Ma session persiste via refresh token (SecureStore).

AC:
- Forms avec react-hook-form + zod.
- Erreurs UX claires.
- Tokens stockés en SecureStore ; logout nettoie tout.
- Guard de routes protégées.
 - Gestion du rôle `customer|merchant` disponible dans le store et utilisé pour guards.
 - Stratégie de refresh token: backoff exponentiel (ex: 0.5s,1s,2s,4s; max 4 essais) et détection d'erreurs fatales (401/invalid-refresh) → logout forcé.

Tâches:
- UI: LoginScreen, RegisterScreen, ProfileScreen.
- lib/api: endpoints /auth/*
- store/auth.ts (Zustand): user {id,email,name?,role}, tokens, actions login/logout/refresh, selecteurs `isCustomer`/`isMerchant`.
- Schémas zod: login/register/refresh responses (user+tokens) et requests.
- Interceptor axios: injecte accessToken, refresh auto avec backoff; retry idempotent sur 401 expiré; cas de logout forcé si refresh invalide.
- Tests: form validation + store.

Dépendances:
- standards/security.md (JWT court + refresh, SecureStore)
- standards/data-model.md (User.role)

Risques:
- Boucle de refresh → limiter essais, couper au bon statut.
- Persistance incohérente → vérifier SecureStore serialisation.

Tests à écrire:
- Unit: store auth (login/logout/refresh, rôle), interceptors (401→refresh→retry, invalid→logout).
- Integration: écrans auth zod validations.
