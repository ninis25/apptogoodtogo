# Sécurité & Privacy
- Auth : JWT court + refresh ; stockage dans SecureStore
- TLS côté backend (HSTS), pas de HTTP
- Validation zod côté client + serveur
- PII minimales ; logs sans données perso
- Droit à l’effacement/export (RGPD)
- Stripe : PaymentIntent, 3DS, Webhooks (anti-fraude)
- Permissions : géoloc (precise/whenInUse) + notifications opt-in
