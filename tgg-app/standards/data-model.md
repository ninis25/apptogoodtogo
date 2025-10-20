# Data Model (DTO côté app)
User { id, email, name?, role: 'customer'|'merchant', createdAt }
Merchant { id, name, address, city, geo:{lat,lng}, hours, kyc:'pending'|'verified' }
Basket { id, merchantId, title, items:[{label,qty}], originalPrice, dealPrice, pickup:{start,end}, stock, status }
Reservation { id, userId, basketId, status:'pending'|'paid'|'cancelled'|'picked_up', qrCode, createdAt }
Payment { id, reservationId, provider:'stripe', amount, currency:'MAD'|'EUR', status, createdAt }
