# Spec 008 — Codes promo & Parrainage (MVP)
AC:
- Champ “code promo” au checkout ; validation serveur.
- Lien de parrainage → crédit sur 1ère commande.
- Règles anti-abus: quota par utilisateur, expiration, non-cumul par défaut.
- Fenêtre d’attribution (ex: 7 jours) et attribution par deep link/code.
- UX d’erreurs claire (code expiré, non éligible, déjà utilisé).

Tâches:
- DTO PromoCode ; endpoint /promo/validate
- UI champ code sur Checkout
- Tests: prix final ajusté
- Implémenter règles de non-cumul (ou expliciter combinabilité si besoin futur).
- Gestion attribution par lien (paramètres deep link) et stockage.

Risques:
- Abus multi-comptes → côté serveur + signaux device.

Tests à écrire:
- Integration: affichage remises, erreurs states; non-cumul.
