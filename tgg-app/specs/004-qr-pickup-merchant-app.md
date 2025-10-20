# Spec 004 — Validation QR côté Commerçant
US:
- Le commerçant scanne le QR et marque la commande "picked_up".

AC:
- Scanner (expo-barcode-scanner) stable et rapide.
- Appel POST /pickup/validate {reservationId, nonce, exp, sig}
- UI feedback (succès/échec), anti double-scan.
- TTL QR 10 min ; anti-replay (nonce unique, signature serveur) ; erreurs claires si expiré/invalide.
- Guard rôle merchant explicite (accès au scanner via rôle).

Tâches:
- Screen: MerchantScanScreen
- Hook: useValidatePickup
- Store: role guard (merchant seulement)
- Tests: simulate scan & API
- Génération QR (côté client: affiche; côté serveur: payload signé {reservationId, nonce, exp, sig}).

Risques:
- Reuse QR: mitiger via nonce+sig+TTL.

Tests à écrire:
- E2E: scan expiré → erreur; scan valide → picked_up; double-scan → pas de double validation.
