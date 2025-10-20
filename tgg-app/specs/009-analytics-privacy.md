# Spec 009 — Analytics & Privacy
AC:
- SDK: PostHog ou Expo Analytics, anonymisé et respectant consentement (gate global).
- Événements: view_list, view_map, view_checkout, view_basket, create_reservation, payment_success, payment_failure, pickup_success, pickup_failure.
- User properties anonymisées: role, locale, consent.
- Offline queue/batching: buffer events offline et flush au réseau dispo.

Tâches:
- lib/analytics.ts (wrapper typé + queue offline)
- Consent screen + storage (consent gate global)
- Tests: events fired selon consent; queue offline puis flush.

Risques:
- Fuite PII: s'assurer de l'anonymisation et masquage.

Tests à écrire:
- Unit: queue offline; consent gate (no events avant consent=true).
