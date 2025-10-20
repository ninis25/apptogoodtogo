# Spec 012 — Multi-devise (MAD/EUR) + Deep Links + Consent Gate

## US
- En tant qu’utilisateur, je vois les prix dans ma monnaie (MAD/EUR) correctement formatés.
- En tant qu’utilisateur, les liens profonds ouvrent directement la réservation concernée.
- En tant qu’utilisateur, aucun tracking n’a lieu tant que je n’ai pas donné mon consentement.

## AC
- Multi-devise: formatters et arrondis commerciaux (MAD/EUR); affichage cohérent app entière.
- Deep links: schéma `makly://reservation/:id` + mapping navigation.
- Consent gate global: tout tracking bloqué si `consent=false`; bascule dynamique après opt-in.

## Tâches (fichiers précis)
- app/lib/currency.ts: formatters MAD/EUR; utilitaires d’arrondi.
- app/constants/deeplinks.ts: schéma/host + helpers de parsing.
- app/app/navigation.tsx: mapping deep links → `ReservationDetails`.
- app/lib/analytics.ts: gate global (consent) + API typée; expose `setConsent`.
- app/screens/ConsentScreen.tsx: collecte consent + stockage; double lien vers Privacy.
- Tests: unit (formatters), integration (deeplink → navigation), analytics consent (no events avant opt-in).

## Dépendances
- Spec 003 (prix), 005 (deeplink reservation), 009 (analytics), 006 (i18n textes consent).

## Risques
- Incohérences devise affichage → centraliser via `currency.ts`.
- Deep links variables selon plateformes → tester iOS/Android/Expo.

## Tests à écrire
- Unit: format MAD/EUR; arrondis.
- Integration: parse `makly://reservation/:id` → nav state.
- Unit: analytics gate bloque/autorise events.


