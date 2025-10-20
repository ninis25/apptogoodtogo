import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';
import pinoHttp from 'pino-http';

const app = express();
app.use(helmet());

// Logger with request id
const logger = pinoHttp({
  genReqId: (req) => req.headers['x-request-id'] as string || crypto.randomUUID(),
  autoLogging: true,
});
app.use(logger);

// CORS from env
const origins = (process.env.CORS_ORIGINS || '*').split(',').map(s => s.trim());
app.use(cors({ origin: origins, methods: ['GET','POST','PUT','DELETE'], allowedHeaders: ['Content-Type', 'Authorization'] }));

app.use(express.json());

// Rate limit from env
const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS || 60_000);
const max = Number(process.env.RATE_LIMIT_MAX || 120);
app.use(rateLimit({ windowMs, limit: max, standardHeaders: true, legacyHeaders: false }));
const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const REFRESH_SECRET = process.env.REFRESH_SECRET || 'dev-refresh-secret-change-me';
const ACCESS_TTL = '15m';
const REFRESH_TTL_DAYS = 30; // 30d

type JwtPayload = { sub: string; role: string; email: string };

function signAccessToken(user: { id: any; role: string; email: string }) {
  const sub = String((user as any).id);
  return jwt.sign({ sub, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: ACCESS_TTL });
}

function addDays(date: Date, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function authMiddleware(req: Request & { user?: JwtPayload }, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });
  const token = header.slice('Bearer '.length);
  try {
    const payload = jwt.verify(token, JWT_SECRET) as JwtPayload;
    req.user = payload;
    next();
  } catch { 
    return res.status(401).json({ error: 'Unauthorized' });
  }
}

function requireRole(roles: string[]) {
  return (req: Request & { user?: JwtPayload }, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}
function base64url(input: string) {
  return Buffer.from(input).toString('base64url');
}

function signQR(payload: string) {
  const secret = process.env.QR_SECRET || 'dev-qr-secret-change-me';
  return crypto.createHmac('sha256', secret).update(payload).digest('base64url');
}


// Health check route
app.get('/', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'TGG Backend API', version: '1.0.0' });
});

// Auth routes
const registerSchema = z.object({ email: z.string().email(), password: z.string().min(6), deviceId: z.string().min(8) });
app.post('/auth/register', async (req: Request, res: Response) => {
  const parse = registerSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: 'Invalid payload', details: parse.error.flatten() });
  const { email, password, deviceId } = parse.data;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(409).json({ error: 'Email already registered' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { email, passwordHash } });
  const accessToken = signAccessToken(user);
  const rawRefresh = `${user.id}.${Date.now()}.${Math.random()}`;
  const tokenHash = await bcrypt.hash(rawRefresh, 10);
  const deviceIdHash = await bcrypt.hash(deviceId, 10);
  const expiresAt = addDays(new Date(), REFRESH_TTL_DAYS);
  await (prisma as any).refreshToken.create({ data: { tokenHash, userId: String(user.id), deviceIdHash, expiresAt } });
  res.status(201).json({ accessToken, refreshToken: rawRefresh, user: { id: user.id, email: user.email, role: user.role } });
});

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6), deviceId: z.string().min(8) });
app.post('/auth/login', async (req: Request, res: Response) => {
  const parse = loginSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: 'Invalid payload', details: parse.error.flatten() });
  const { email, password, deviceId } = parse.data;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const accessToken = signAccessToken(user);
  const rawRefresh = `${user.id}.${Date.now()}.${Math.random()}`;
  const tokenHash = await bcrypt.hash(rawRefresh, 10);
  const deviceIdHash = await bcrypt.hash(deviceId, 10);
  const expiresAt = addDays(new Date(), REFRESH_TTL_DAYS);
  await (prisma as any).refreshToken.create({ data: { tokenHash, userId: String(user.id), deviceIdHash, expiresAt } });
  res.json({ accessToken, refreshToken: rawRefresh, user: { id: user.id, email: user.email, role: user.role } });
});

// Refresh token rotation
const refreshSchema = z.object({ refreshToken: z.string().min(10), deviceId: z.string().min(8) });
app.post('/auth/refresh', async (req: Request, res: Response) => {
  const parse = refreshSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: 'Invalid payload', details: parse.error.flatten() });
  const { refreshToken, deviceId } = parse.data;
  // Find matching hashed refresh token
  const tokens = await (prisma as any).refreshToken.findMany({ where: { revokedAt: null, expiresAt: { gt: new Date() } } });
  let match: typeof tokens[number] | null = null;
  for (const t of tokens) {
    const ok = await bcrypt.compare(refreshToken, t.tokenHash);
    const deviceOk = await bcrypt.compare(deviceId, t.deviceIdHash);
    if (ok && deviceOk) { match = t; break; }
  }
  if (!match) return res.status(401).json({ error: 'Invalid refresh token' });

  // Rotate: revoke old, issue new
  await (prisma as any).refreshToken.update({ where: { id: match.id }, data: { revokedAt: new Date() } });
  const user = await prisma.user.findUnique({ where: { id: String((match as any).userId) } });
  if (!user) return res.status(401).json({ error: 'Invalid refresh token' });
  const accessToken = signAccessToken(user);
  const rawRefresh = `${user.id}.${Date.now()}.${Math.random()}`;
  const tokenHash = await bcrypt.hash(rawRefresh, 10);
  const deviceIdHash = await bcrypt.hash(deviceId, 10);
  const expiresAt = addDays(new Date(), REFRESH_TTL_DAYS);
  await (prisma as any).refreshToken.create({ data: { tokenHash, userId: String(user.id), deviceIdHash, expiresAt } });
  res.json({ accessToken, refreshToken: rawRefresh, user: { id: user.id, email: user.email, role: user.role } });
});

// Logout (revoke provided refresh token)
const logoutSchema = z.object({ refreshToken: z.string().min(10) });
app.post('/auth/logout', async (req: Request, res: Response) => {
  const parse = logoutSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: 'Invalid payload', details: parse.error.flatten() });
  const { refreshToken } = parse.data;
  const tokens = await (prisma as any).refreshToken.findMany({ where: { revokedAt: null } });
  for (const t of tokens) {
    const ok = await bcrypt.compare(refreshToken, t.tokenHash);
    if (ok) {
      await (prisma as any).refreshToken.update({ where: { id: (t as any).id }, data: { revokedAt: new Date() } });
      break;
    }
  }
  res.json({ ok: true });
});

// Get baskets with filters
app.get('/baskets', async (req: Request, res: Response) => {
  try {
    const maxPrice = Number(req.query.maxPrice ?? Number.MAX_SAFE_INTEGER);
    const radiusKm = Number(req.query.radiusKm ?? Number.MAX_SAFE_INTEGER);
    const category = req.query.category as string;
    
    const baskets = await prisma.basket.findMany({ 
      take: 100,
      include: {
        merchant: true
      }
    });
    
    // Filter by price and category
    let filtered = baskets.filter((b) => b.price <= maxPrice);
    
    if (category) {
      filtered = filtered.filter((b) => b.category === category);
    }
    
    // Sort by price then stock
    filtered.sort((a, b) => (a.price - b.price) || ((b.stock ?? 0) - (a.stock ?? 0)));
    
    res.json({ 
      baskets: filtered.map((b) => ({ 
        id: b.id, 
        title: b.title, 
        description: b.description,
        dealPrice: b.price, 
        originalPrice: Math.round(b.price * 1.3), // Prix original simulé
        stock: b.stock ?? 0,
        currency: b.currency,
        category: b.category,
        image: b.image,
        pickupStart: b.pickupStart,
        merchant: {
          id: b.merchant.id,
          name: b.merchant.name,
          address: b.merchant.address,
          city: b.merchant.city,
          rating: b.merchant.rating,
          image: b.merchant.image
        }
      })) 
    });
  } catch (error) {
    console.error('Error fetching baskets:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create basket (merchant)
app.post('/baskets', authMiddleware, requireRole(['ADMIN','MERCHANT']), async (req: Request, res: Response) => {
  try {
    const body = req.body as { 
      title: string; 
      items?: string[]; 
      price: number; 
      slot?: string; 
      stock?: number; 
      currency: string;
      category?: string;
      description?: string;
    };
    
    if (!body?.title || !body?.price) {
      return res.status(400).json({ error: 'Title and price are required' });
    }
    
    // For MVP, create with first merchant
    const firstMerchant = await prisma.merchant.findFirst();
    if (!firstMerchant) {
      return res.status(500).json({ error: 'No merchant available' });
    }
    
    const created = await prisma.basket.create({ 
      data: { 
        merchantId: firstMerchant.id,
        title: body.title, 
        description: body.description || body.items?.join(', ') || '', 
        price: body.price, 
        currency: body.currency, 
        stock: body.stock ?? 1,
        pickupStart: body.slot ? new Date(body.slot) : new Date(),
        category: body.category || 'plat_principal',
        image: `https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&random=${Date.now()}`
      } 
    });
    
    res.status(201).json({ id: created.id, status: 'created' });
  } catch (error) {
    console.error('Error creating basket:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create reservation
app.post('/reservations', authMiddleware, async (req: Request & { user?: JwtPayload }, res: Response) => {
  try {
    const { basketId } = req.body as { basketId: number };
    
    const basket = await prisma.basket.findUnique({ 
      where: { id: Number(basketId) },
      include: { merchant: true }
    });
    
    if (!basket) {
      return res.status(404).json({ error: 'Basket not found' });
    }
    
    if ((basket.stock ?? 0) <= 0) {
      return res.status(409).json({ error: 'Out of stock' });
    }
    
    const reservation = await prisma.reservation.create({ 
      data: { 
        basketId: basket.id, 
        status: 'pending', 
        pickupStart: basket.pickupStart,
        customerEmail: req.user?.email,
        customerId: req.user?.sub
      } 
    });
    
    res.json({ 
      id: reservation.id, 
      amount: basket.price, 
      currency: basket.currency, 
      pickupStart: reservation.pickupStart 
    });
  } catch (error) {
    console.error('Error creating reservation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create payment intent
app.post('/payments/intent', authMiddleware, async (req: Request, res: Response) => {
  try {
    const { reservationId } = req.body as { reservationId: number };
    
    const reservation = await prisma.reservation.findUnique({ 
      where: { id: Number(reservationId) }, 
      include: { basket: true } 
    });
    
    if (!reservation || !reservation.basket) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    
    if ((reservation.basket.stock ?? 0) <= 0) {
      return res.status(409).json({ error: 'Out of stock' });
    }
    
    // Mock Stripe PaymentIntent
    const clientSecret = `cs_test_${reservation.id}_${Date.now()}`;
    const idempotencyKey = `idem-${reservation.id}`;
    
    // Store payment intent ID
    await prisma.reservation.update({ 
      where: { id: reservation.id }, 
      data: { paymentIntentId: `pi_${reservation.id}` } 
    });
    
    res.json({ 
      intentId: `pi_${reservation.id}`, 
      clientSecret, 
      idempotencyKey 
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Checkout reservation
app.post('/reservations/checkout', authMiddleware, async (req: Request, res: Response) => {
  try {
    const { reservationId } = req.body as { reservationId: number; intentId: string };
    
    const reservation = await prisma.reservation.findUnique({ 
      where: { id: Number(reservationId) }, 
      include: { basket: true } 
    });
    
    if (!reservation || !reservation.basket) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    
    if ((reservation.basket.stock ?? 0) <= 0) {
      return res.status(409).json({ error: 'Out of stock' });
    }
    
    // Decrement stock and mark as paid; generate QR
    await prisma.$transaction([
      prisma.basket.update({ 
        where: { id: reservation.basketId }, 
        data: { stock: (reservation.basket.stock ?? 1) - 1 } 
      }),
      prisma.reservation.update({ 
        where: { id: reservation.id }, 
        data: { 
          status: 'paid'
        } 
      }),
    ]);

    // Generate QR payload and signature
    const payloadObj = { rid: reservation.id, ts: Date.now() };
    const qrPayload = base64url(JSON.stringify(payloadObj));
    const qrSig = signQR(qrPayload);

    const updated = await prisma.reservation.update({
      where: { id: reservation.id },
      data: { qr: `${qrPayload}.${qrSig}`, qrPayload, qrSig }
    });

    res.json({ ok: true, qr: updated.qr, pickupStart: reservation.pickupStart });
  } catch (error) {
    console.error('Error checking out reservation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get orders (merchant)
app.get('/orders', authMiddleware, requireRole(['ADMIN','MERCHANT']), async (req: Request, res: Response) => {
  try {
    const status = String(req.query.status ?? 'paid');
    
    const results = await prisma.reservation.findMany({ 
      where: { status }, 
      take: 100,
      include: { basket: true }
    });
    
    res.json(results.map((r) => ({ 
      id: r.id, 
      customer: r.customerEmail ?? 'N/A', 
      picked_up: r.status === 'picked_up',
      basketTitle: r.basket.title,
      amount: r.basket.price
    })));
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create merchant (MVP)
app.post('/merchants', authMiddleware, requireRole(['ADMIN','MERCHANT']), async (req: Request, res: Response) => {
  try {
    const body = req.body as {
      name: string;
      address: string;
      city: string;
      latitude: number;
      longitude: number;
      description?: string;
      image?: string;
    };

    if (!body?.name || !body?.address || !body?.city || typeof body.latitude !== 'number' || typeof body.longitude !== 'number') {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const slug = body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const created = await prisma.merchant.create({
      data: {
        slug,
        name: body.name,
        address: body.address,
        city: body.city,
        latitude: body.latitude,
        longitude: body.longitude,
        description: body.description ?? null,
        image: body.image ?? null,
      },
    });

    res.status(201).json({ id: created.id, slug: created.slug });
  } catch (error) {
    console.error('Error creating merchant:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Validate pickup
app.post('/pickup/validate', authMiddleware, requireRole(['ADMIN','MERCHANT']), async (req: Request, res: Response) => {
  try {
    const { payload, sig } = req.body as { payload: string; sig: string };
    if (!payload || !sig) return res.status(400).json({ status: 'invalid' });
    const expected = signQR(payload);
    if (expected !== sig) return res.status(400).json({ status: 'invalid_signature' });
    let rid: number | null = null;
    try {
      const obj = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { rid: number; ts: number };
      rid = obj.rid;
    } catch {
      return res.status(400).json({ status: 'invalid_payload' });
    }
    const reservation = await prisma.reservation.findUnique({ where: { id: Number(rid) } });
    if (!reservation) return res.status(400).json({ status: 'invalid' });
    if (reservation.qrPayload !== payload || reservation.qrSig !== sig) return res.status(400).json({ status: 'mismatch' });
    if (reservation.status === 'picked_up') return res.status(409).json({ status: 'already_picked_up' });
    await prisma.reservation.update({ where: { id: reservation.id }, data: { status: 'picked_up' } });
    res.json({ status: 'ok', id: reservation.id });
  } catch (error) {
    console.error('Error validating pickup:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get customer reservations
app.get('/reservations/customer', authMiddleware, async (req: Request & { user?: JwtPayload }, res: Response) => {
  try {
    const reservations = await prisma.reservation.findMany({
      where: { customerId: req.user?.sub },
      include: { basket: true },
      orderBy: { createdAt: 'desc' }
    });
    
    res.json({ 
      reservations: reservations.map(r => ({
        id: r.id,
        basketTitle: r.basket.title,
        status: r.status,
        qr: r.qr,
        pickupStart: r.pickupStart,
        amount: r.basket.price,
        currency: r.basket.currency
      }))
    });
  } catch (error) {
    console.error('Error fetching customer reservations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: any) => {
  const status = err.status || 500;
  const is4xx = status >= 400 && status < 500;
  (req as any).log?.error({ err, status }, 'request_error');
  if (status === 429) {
    return res.status(429).json({ error: 'Too many requests' });
  }
  if (is4xx) {
    return res.status(status).json({ error: err.message || 'Bad request' });
  }
  res.status(500).json({ error: 'Internal server error' });
});

export default app;

if (process.env.NODE_ENV !== 'test') {
  const PORT = Number(process.env.PORT ?? 4000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 TGG Backend API running on http://0.0.0.0:${PORT}`);
  });
}