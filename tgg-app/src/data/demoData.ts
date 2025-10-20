type CategoryKey = 'brunch' | 'boulangerie' | 'patisserie' | 'pizza' | 'sushis' | 'kebab' | 'asiatique' | 'cafe' | 'burgers' | 'salades';

type CategoryMeta = {
  key: CategoryKey;
  name: string; // Nom d’affichage
  color: string; // Couleur de badge
  image: any; // require local asset
};

const images = {
  aaa: require('../../assets/restaurants/aaa.jpg'),
  bbb: require('../../assets/restaurants/bbb.jpg'),
  ccc: require('../../assets/restaurants/ccc.jpg'),
  patiss: require('../../assets/restaurants/patiss.jpg'),
  pizzaaaa: require('../../assets/restaurants/pizzaaaa.jpg'),
  susshi: require('../../assets/restaurants/susshi.jpg'),
  croissant: require('../../assets/restaurants/croissant.avif'),
  pain: require('../../assets/restaurants/paiiin.avif'),
  webp1: require('../../assets/restaurants/dddddd.webp'),
  webp2: require('../../assets/restaurants/eeeee.webp'),
};

export const categories: CategoryMeta[] = [
  { key: 'brunch', name: 'Brunch', color: '#F28C28', image: images.aaa },
  { key: 'boulangerie', name: 'Boulangerie', color: '#C47A2C', image: images.croissant },
  { key: 'patisserie', name: 'Pâtisserie', color: '#E06C75', image: images.patiss },
  { key: 'pizza', name: 'Pizza', color: '#E67E22', image: images.pizzaaaa },
  { key: 'sushis', name: 'Sushis', color: '#27AE60', image: images.susshi },
  { key: 'kebab', name: 'Kebab', color: '#D35400', image: images.bbb },
  { key: 'asiatique', name: 'Asiatique', color: '#16A085', image: images.ccc },
  { key: 'cafe', name: 'Café', color: '#8D6E63', image: images.webp2 },
  { key: 'burgers', name: 'Burgers', color: '#C0392B', image: images.webp1 },
  { key: 'salades', name: 'Salades', color: '#2ECC71', image: images.pain },
];

export function getCategoryMeta(input?: string): CategoryMeta | undefined {
  if (!input) return undefined;
  const key = input.toLowerCase() as CategoryKey;
  return categories.find((c) => c.key === key);
}

export function pickCategoryImage(category?: string): any | undefined {
  return getCategoryMeta(category)?.image;
}

// Heuristique: si aucune catégorie explicite, déduire depuis titre/description
export function inferCategoryFromText(text?: string): CategoryKey | undefined {
  if (!text) return undefined;
  const t = text.toLowerCase();
  if (/(sushi|maki|japon|saumon)/.test(t)) return 'sushis';
  if (/(pizza|margherita|pepperoni)/.test(t)) return 'pizza';
  if (/(croissant|boulanger|pain|baguette)/.test(t)) return 'boulangerie';
  if (/(patisserie|éclair|tarte|cake|gateau|gâteau)/.test(t)) return 'patisserie';
  if (/(kebab|shawarma|tacos)/.test(t)) return 'kebab';
  if (/(ramen|wok|asiat|noodle)/.test(t)) return 'asiatique';
  if (/(brunch|avocado|pancake|oeuf|oeufs)/.test(t)) return 'brunch';
  if (/(cafe|coffee|latte|espresso)/.test(t)) return 'cafe';
  if (/(burger|cheese|bacon|double)/.test(t)) return 'burgers';
  if (/(salade|salad|veggie|vegan|healthy)/.test(t)) return 'salades';
  return undefined;
}

// Génère des paniers de démonstration si l’API ne renvoie pas assez d’items
export function generateDemoBaskets(count: number, startId = 1000) {
  const out: any[] = [];
  for (let i = 0; i < count; i++) {
    const meta = categories[i % categories.length];
    out.push({
      id: startId + i,
      title: `${meta.name} spécial #${i + 1}`,
      description: `Sélection ${meta.name} fraîche du jour`,
      dealPrice: 29 + (i % 4) * 5,
      originalPrice: 39 + (i % 4) * 5,
      imageUrl: meta.image,
      pickupWindow: undefined,
      stock: 5,
      distanceKm: 1 + (i % 5),
      currency: 'MAD',
      category: meta.key,
      merchant: {
        id: 500 + i,
        name: `${meta.name} Corner`,
        address: 'Rue principale',
        city: 'Casablanca',
        rating: 4.2,
      },
    });
  }
  return out;
}


export const demoBaskets = [
  {
    id: 1,
    title: "Panier du jour - Restaurant Le Bistrot",
    description: "Assortiment de plats du jour",
    dealPrice: 29,
    originalPrice: 45,
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400",
    pickupWindow: "18h00 - 19h00",
    stock: 5,
    distanceKm: 0.8,
    currency: "MAD",
    category: "plat_principal",
    pickupStart: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    merchant: {
      id: 1,
      name: "Restaurant Le Bistrot",
      address: "123 Rue Mohammed V",
      city: "Casablanca",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200"
    }
  },
  {
    id: 2,
    title: "Viennoiseries du matin - Boulangerie Artisanale",
    description: "Croissants, pains au chocolat et brioches",
    dealPrice: 15,
    originalPrice: 25,
    imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
    pickupWindow: "08h00 - 09h00",
    stock: 8,
    distanceKm: 1.2,
    currency: "MAD",
    category: "viennoiserie",
    pickupStart: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
    merchant: {
      id: 2,
      name: "Boulangerie Artisanale",
      address: "45 Avenue Hassan II",
      city: "Casablanca",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200"
    }
  },
  {
    id: 3,
    title: "Sushi frais - Sushi Bar Tokyo",
    description: "Assortiment de sushis et sashimis",
    dealPrice: 45,
    originalPrice: 70,
    imageUrl: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
    pickupWindow: "19h30 - 20h30",
    stock: 3,
    distanceKm: 2.1,
    currency: "MAD",
    category: "sushi",
    pickupStart: new Date(Date.now() + 3.5 * 60 * 60 * 1000).toISOString(),
    merchant: {
      id: 3,
      name: "Sushi Bar Tokyo",
      address: "78 Boulevard Zerktouni",
      city: "Casablanca",
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=200"
    }
  },
  {
    id: 4,
    title: "Sandwichs gourmets - Café Central",
    description: "Sandwichs aux ingrédients frais du jour",
    dealPrice: 22,
    originalPrice: 35,
    imageUrl: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400",
    pickupWindow: "12h00 - 13h00",
    stock: 6,
    distanceKm: 0.5,
    currency: "MAD",
    category: "sandwich",
    pickupStart: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
    merchant: {
      id: 4,
      name: "Café Central",
      address: "12 Place des Nations Unies",
      city: "Casablanca",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=200"
    }
  },
  {
    id: 5,
    title: "Pâtisseries fines - Pâtisserie Royale",
    description: "Éclairs, tartes et gâteaux maison",
    dealPrice: 35,
    originalPrice: 55,
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    pickupWindow: "16h00 - 17h00",
    stock: 4,
    distanceKm: 1.8,
    currency: "MAD",
    category: "patisserie",
    pickupStart: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
    merchant: {
      id: 5,
      name: "Pâtisserie Royale",
      address: "89 Rue Allal Ben Abdellah",
      city: "Casablanca",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200"
    }
  }
];

export const mockApiResponse = {
  baskets: demoBaskets
};
