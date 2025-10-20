# Spec 003 — Réservation + Paiement (Stripe)
US:
- Je réserve un panier et je paie en sécurité.

AC:
- Intégration @stripe/stripe-react-native (test card OK).
- PaymentIntent + confirm ; statut réservation "paid".
- Écran confirmation avec QR code.
- Multi-devise: MAD/EUR supportés (affichage, formatters, arrondis commerciaux).
- Idempotency keys pour requêtes critiques (création réservation/paiement).
- 3DS: gestion cancel/timeout + UX de retry claire.
- Repricing côté serveur + re-vérif stock au moment du paiement.

Tâches:
- Screen: BasketDetails → CheckoutScreen → ConfirmationScreen
- Hook: useCreateReservation, useCreatePaymentIntent
- QR: expo-barcode + données (reservationId, hash)
- Tests: mock Stripe + flux heureux/erreurs
- Formatters devise (MAD/EUR) + affichage.
- Gestion idempotency keys (header) et reprise après échec.
- Flows d'erreur 3DS: cancel/timeout → retry / abandon.
- Appel final serveur pour repricing + re-vérif stock avant confirm.

Dépendances:
- Standards/api.md (endpoints), standards/data-model.md (Payment.currency)

Risques:
- Incohérences prix/stock → toujours se fier au serveur avant confirm.
- 3DS UX frustrante → prévoir annulation propre.

Tests à écrire:
- Integration: multi-devise formatters.
- E2E: 3DS cancel/timeout/retry; idempotency (pas de double réservation).
