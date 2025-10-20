# Spec 007 — Onboarding Commerçant (KYC light)
AC:
- Formulaire infos boutique (nom, adresse, horaires).
- Upload simple (logo, vitrine) → backend presigned URL.
- Statut kyc:'pending'→'verified' (mock pour v1).
- Validations: adresse (format), horaires (plages valides), champs obligatoires.
- Contraintes upload: taille max (ex: 2MB), extensions autorisées (jpg/png/webp).
- États: pending → verified | rejected, avec possibilité de re-submit après corrections.

Tâches:
- Screen: MerchantOnboarding
- Hook: useSubmitKyc
- Tests: form & transitions
- Gestion des états et affichage d'erreurs serveur; re-submit si rejected.

Risques:
- Uploads instables → reprise/ancrage presigned.

Tests à écrire:
- Validation client, transitions pending→verified|rejected, re-submit.
