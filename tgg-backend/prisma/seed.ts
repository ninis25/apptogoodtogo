import { PrismaClient } from '@prisma/client';
import path from 'path';
import fs from 'fs/promises';

const prisma = new PrismaClient();

async function readJson<T>(relativePath: string): Promise<T> {
  const filePath = path.resolve(__dirname, '..', relativePath);
  const raw = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(raw) as T;
}

async function main() {
  await prisma.basket.deleteMany();
  await prisma.merchant.deleteMany();
  await prisma.user.deleteMany();

  const bcrypt = await import('bcrypt');
  const adminHash = await bcrypt.hash('admin123', 10);
  const customerHash = await bcrypt.hash('customer123', 10);
  await prisma.user.createMany({
    data: [
      { email: 'admin@example.com', role: 'ADMIN', passwordHash: adminHash },
      { email: 'customer@example.com', role: 'CUSTOMER', passwordHash: customerHash },
    ],
  });

        type MerchantInput = {
          slug: string;
          name: string;
          address: string;
          city: string;
          latitude: number;
          longitude: number;
          description?: string;
          rating?: number;
          image?: string;
        };

  type BasketInput = {
    merchantSlug: string;
    title: string;
    description: string;
    price: number;
    currency: 'MAD';
    pickupStart: string;
    category?: string;
    image?: string;
  };

  const merchants = await readJson<MerchantInput[]>('fixtures/merchants.json');
  const baskets = await readJson<BasketInput[]>('fixtures/baskets.json');

  await prisma.merchant.createMany({
    data: merchants.map((m) => ({
      slug: m.slug,
      name: m.name,
      address: m.address,
      city: m.city,
      latitude: m.latitude,
      longitude: m.longitude,
      description: m.description,
      rating: m.rating,
      image: m.image,
    })),
  });

  const allMerchants = await prisma.merchant.findMany({ select: { id: true, slug: true } });
  const slugToId = new Map(allMerchants.map((m) => [m.slug, m.id] as const));

  for (const b of baskets) {
    const merchantId = slugToId.get(b.merchantSlug);
    if (!merchantId) continue;
    await prisma.basket.create({
      data: {
        merchantId,
        title: b.title,
        description: b.description,
        price: b.price,
        currency: b.currency,
        stock: 1, // Default stock
        pickupStart: new Date(b.pickupStart), // Use pickupStart from fixture
        category: b.category,
        image: b.image,
      },
    });
  }

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
