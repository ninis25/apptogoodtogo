# Spec 005 — Notifications
US:
- Je reçois un rappel avant mon créneau de retrait.

AC:
- expo-notifications configuré ; permission opt-in.
- Planification locale à la création de réservation.
- Deep-link vers ReservationDetails.
- Timezone locale respectée.
- Mise à jour/annulation du rappel si créneau de retrait change.
- Limites OS documentées (iOS/Android) et prises en compte (exact scheduling, background limits).
- Deep-link: makly://reservation/:id

Tâches:
- lib/notifications.ts (register, scheduleReminder)
- events: onReservationPaid → schedule
- Tests: planification (mock)
- Gestion TZ: convertir horaires retrait → locale device.
- Update/cancel: écoute des updates réservation → replanifier/annuler.
- Doc: limitations par OS, critères de fiabilité.
