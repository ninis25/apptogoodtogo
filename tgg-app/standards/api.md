# Contrat API (v1)
POST /auth/register {email,password}
POST /auth/login {email,password}
POST /auth/refresh {refreshToken}
GET  /me
GET  /merchants?lat&lng&radiusKm
GET  /baskets?merchantId or lat/lng
POST /reservations {basketId}
GET  /reservations/my
POST /payments/intent {reservationId}
POST /payments/confirm {paymentMethodId,intentId}
POST /pickup/validate {reservationId, qrCode}
