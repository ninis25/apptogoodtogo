import { http, HttpResponse } from 'msw';

const API_BASE = 'https://api.makly.local';

export const handlers = [
  // Merchants nearby
  http.get(`${API_BASE}/merchants`, ({ request }) => {
    return HttpResponse.json({
      merchants: [
        { id: 'm1', name: 'Boulangerie Y', geo: { lat: 33.59, lng: -7.62 } },
        { id: 'm2', name: 'Pâtisserie Z', geo: { lat: 33.6, lng: -7.63 } },
      ],
    });
  }),

  // Baskets nearby with distance/price/stock
  http.get(`${API_BASE}/baskets`, ({ request }) => {
    const url = new URL(request.url);
    const maxPrice = Number(url.searchParams.get('maxPrice') ?? Infinity);
    const radius = Number(url.searchParams.get('radiusKm') ?? Infinity);
    const centerLat = Number(url.searchParams.get('lat') ?? 33.59);
    const centerLng = Number(url.searchParams.get('lng') ?? -7.62);
    const all = [
      { id: 'b1', merchantId: 'm1', title: 'Panier Anti-Gaspi', dealPrice: 29, stock: 2, distanceKm: 0.5 },
      { id: 'b2', merchantId: 'm2', title: 'Panier Sucré', dealPrice: 25, stock: 1, distanceKm: 1.2 },
      { id: 'b3', merchantId: 'm1', title: 'Panier Salé', dealPrice: 35, stock: 5, distanceKm: 0.8 },
    ];
    const filtered = all.filter((b) => b.dealPrice <= maxPrice && b.distanceKm <= radius);
    filtered.sort((a, b) => a.distanceKm - b.distanceKm || a.dealPrice - b.dealPrice || b.stock - a.stock);
    return HttpResponse.json({ baskets: filtered });
  }),

  // Create basket (merchant)
  http.post(`${API_BASE}/baskets`, async ({ request }) => {
    const body = await request.json();
    if (!body?.title || !body?.price) {
      return new HttpResponse(JSON.stringify({ error: 'invalid' }), { status: 400 });
    }
    return HttpResponse.json({ id: 'b_new', status: 'created' }, { status: 201 });
  }),

  // Orders of the day (paid)
  http.get(`${API_BASE}/orders`, ({ request }) => {
    const url = new URL(request.url);
    const status = url.searchParams.get('status');
    if (status !== 'paid') return HttpResponse.json({ orders: [] });
    const today = url.searchParams.get('date');
    return HttpResponse.json([
      { id: 'o1', customer: 'Alice', picked_up: false },
      { id: 'o2', customer: 'Bob', picked_up: true },
    ]);
  }),

  // Reservations create
  http.post(`${API_BASE}/reservations`, async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({ id: 'r1', basketId: body.basketId, status: 'pending', amount: 29, currency: 'MAD', pickupStart: new Date(Date.now() + 60*60*1000).toISOString() });
  }),

  // Reservations list (customer)
  http.get(`${API_BASE}/reservations`, () => {
    return HttpResponse.json([
      { id: 'r1', status: 'pending', pickupStart: new Date(Date.now() + 60*60*1000).toISOString() },
      { id: 'r2', status: 'paid', qr: 'QR123', pickupStart: new Date(Date.now() + 30*60*1000).toISOString() },
      { id: 'r3', status: 'picked_up', qr: 'QR999', pickupStart: new Date(Date.now() - 10*60*1000).toISOString() },
    ]);
  }),

  // Payments intent (idempotent)
  http.post(`${API_BASE}/payments/intent`, async ({ request }) => {
    const body = await request.json();
    const reservationId = body?.reservationId ?? 'unknown';
    const key = `idem-${reservationId}`;
    return HttpResponse.json({ intentId: 'pi_123', clientSecret: `cs_test_${reservationId}`, idempotencyKey: key });
  }),

  // Checkout to confirm reservation and return QR
  http.post(`${API_BASE}/reservations/checkout`, async ({ request }) => {
    const body = await request.json();
    if (body.forceOutOfStock) {
      return new HttpResponse(JSON.stringify({ error: 'out_of_stock' }), { status: 409 });
    }
    return HttpResponse.json({ ok: true, qr: 'QR123', pickupStart: new Date(Date.now() + 45*60*1000).toISOString() });
  }),

  // Pickup validate
  http.post(`${API_BASE}/pickup/validate`, async ({ request }) => {
    const body = await request.json();
    if (body?.qr === 'OK') return HttpResponse.json({ status: 'ok' });
    return new HttpResponse(JSON.stringify({ status: 'invalid' }), { status: 400 });
  }),
];


