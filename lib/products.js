import { reviewsByProduct } from './reviews.js';

export const MAX_PRICE = 1000;

export const CATEGORIES = [
  { slug: 'all', label: 'All' },
  { slug: 'electronics', label: 'Electronics' },
  { slug: 'clothing', label: 'Clothing' },
  { slug: 'home', label: 'Home' },
];

// Category-matched product photography and color variant data.
const catalogue = [
  // Clothing (10 products)
  {
    id: '1',
    title: "Kiprun Jogflow 150 Breathe Men's Running Shoes – Breathable Mesh",
    brand: 'Kiprun',
    price: 99,
    category: 'clothing',
    rating: 4.6,
    totalRatings: 2847,
    ratingBreakdown: { 5: 68, 4: 21, 3: 6, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Crimson Red',
        hex: '#DC2626',
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=85',
        ],
      },
      {
        name: 'Royal Blue',
        hex: '#2563EB',
        images: [
          'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=85',
        ],
      },
      {
        name: 'Obsidian Black',
        hex: '#111827',
        images: [
          'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=85',
        ],
      },
      {
        name: 'Cloud White',
        hex: '#F8FAFC',
        images: [
          'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85',
        ],
      },
    ],
    description: 'Kiprun Jogflow 150 Breathe running shoes with a breathable mesh upper and cushioned EVA sole, designed for regular runs up to 10 km per week.',
  },
  {
    id: '3',
    title: 'Troubadour Apex Compact Backpack 4.0 – 16L Laptop Daypack',
    brand: 'Troubadour',
    price: 129,
    category: 'clothing',
    rating: 4.5,
    totalRatings: 1642,
    ratingBreakdown: { 5: 64, 4: 23, 3: 8, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Charcoal Black',
        hex: '#1E293B',
        images: [
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85&sat=-20',
        ],
      },
      {
        name: 'Saddle Tan',
        hex: '#B45309',
        images: [
          'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Forest Olive',
        hex: '#3F6212',
        images: [
          'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'The 16-litre Apex Compact 4.0 backpack fits laptops up to 16 inches and uses Troubadour weatherproof fabric for work and travel.',
  },
  {
    id: '5',
    title: 'Solace Polarized Sunglasses for Men & Women – UV400 Protection',
    brand: 'Solace',
    price: 149,
    category: 'clothing',
    rating: 4.4,
    totalRatings: 984,
    ratingBreakdown: { 5: 61, 4: 24, 3: 9, 2: 4, 1: 2 },
    colors: [
      {
        name: 'Matte Black',
        hex: '#0F172A',
        images: [
          'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=85&bri=-6',
        ],
      },
      {
        name: 'Tortoise Amber',
        hex: '#B45309',
        images: [
          'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'Polarized sunglasses with UV400 lenses and a lightweight, flexible frame.',
  },
  {
    id: '7',
    title: "Northwind Men's Relaxed-Fit Cotton Crew Neck T-Shirt",
    brand: 'Northwind',
    price: 29,
    category: 'clothing',
    rating: 4.5,
    totalRatings: 3420,
    ratingBreakdown: { 5: 65, 4: 22, 3: 8, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Optic White',
        hex: '#F8FAFC',
        images: [
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
      {
        name: 'Jet Black',
        hex: '#111827',
        images: [
          'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
      {
        name: 'Cobalt Blue',
        hex: '#2563EB',
        images: [
          'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
    ],
    description: 'A soft, relaxed-fit cotton t-shirt with a reinforced collar, made for everyday wear.',
  },
  {
    id: '11',
    title: 'Northwind Classic Denim Jacket – Mid-Weight, Button-Front, Chest Pockets',
    brand: 'Northwind',
    price: 89,
    category: 'clothing',
    rating: 4.6,
    totalRatings: 1128,
    ratingBreakdown: { 5: 69, 4: 20, 3: 7, 2: 2, 1: 2 },
    colors: [
      {
        name: 'Classic Indigo',
        hex: '#1D4ED8',
        images: [
          'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Washed Black',
        hex: '#18181B',
        images: [
          'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'A classic mid-weight denim jacket with two chest pockets and a relaxed fit.',
  },
  {
    id: '12',
    title: 'Northwind Ribbed Merino Wool Beanie – Warm Winter Knit Cap',
    brand: 'Northwind',
    price: 25,
    category: 'clothing',
    rating: 4.5,
    totalRatings: 876,
    ratingBreakdown: { 5: 66, 4: 22, 3: 7, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Terracotta',
        hex: '#9A3412',
        images: [
          'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1510598137343-929926b4780d?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Slate Grey',
        hex: '#64748B',
        images: [
          'https://images.unsplash.com/photo-1510598137343-929926b4780d?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1510598137343-929926b4780d?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'A warm, ribbed merino beanie that stretches to fit most adults.',
  },
  {
    id: '13',
    title: 'Stride Canvas Low-Top Sneakers – Vulcanised Rubber Sole, Cotton Lining',
    brand: 'Stride',
    price: 79,
    category: 'clothing',
    rating: 4.7,
    totalRatings: 1935,
    ratingBreakdown: { 5: 73, 4: 18, 3: 5, 2: 2, 1: 2 },
    colors: [
      {
        name: 'Canvas White',
        hex: '#F8FAFC',
        images: [
          'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85',
        ],
      },
      {
        name: 'Core Black',
        hex: '#111827',
        images: [
          'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85',
        ],
      },
    ],
    description: 'Low-top canvas sneakers with a vulcanised rubber sole and a soft cotton lining.',
  },
  {
    id: '14',
    title: 'House of Blanks 12 oz Cotton Fleece Pullover Hoodie – Heather Grey',
    brand: 'House of Blanks',
    price: 69,
    category: 'clothing',
    rating: 4.6,
    totalRatings: 2210,
    ratingBreakdown: { 5: 68, 4: 21, 3: 6, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Heather Grey',
        hex: '#9CA3AF',
        images: [
          'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Obsidian Black',
        hex: '#18181B',
        images: [
          'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'A 12 oz, 100% cotton fleece pullover hoodie with a drawstring hood, kangaroo pocket, ribbed cuffs and hem.',
  },
  {
    id: '25',
    title: 'Northwind Slim Leather Bifold Wallet with 6 Card Slots',
    brand: 'Northwind',
    price: 49,
    category: 'clothing',
    rating: 4.5,
    totalRatings: 754,
    ratingBreakdown: { 5: 65, 4: 23, 3: 7, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Chestnut Brown',
        hex: '#78350F',
        images: [
          'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1517254797898-04ca24fef9dd?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Carbon Black',
        hex: '#111827',
        images: [
          'https://images.unsplash.com/photo-1517254797898-04ca24fef9dd?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1517254797898-04ca24fef9dd?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'A slim bifold wallet with six card slots and a note pocket.',
  },
  {
    id: '26',
    title: 'Northwind Cotton Crew Socks – Pack of 3 Pairs, Reinforced Heel & Toe',
    brand: 'Northwind',
    price: 19,
    category: 'clothing',
    rating: 4.4,
    totalRatings: 1490,
    ratingBreakdown: { 5: 60, 4: 25, 3: 9, 2: 4, 1: 2 },
    images: [
      'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=900&q=85&bri=-4',
    ],
    description: 'Three pairs of breathable cotton crew socks with reinforced heels and toes.',
  },

  // Electronics (10 products — spanning up to $999)
  {
    id: '2',
    title: 'Sonic Wireless Over-Ear Headphones with Active Noise Cancellation, 30-Hour Battery',
    brand: 'Sonic',
    price: 219,
    category: 'electronics',
    rating: 4.7,
    totalRatings: 4892,
    ratingBreakdown: { 5: 74, 4: 17, 3: 5, 2: 2, 1: 2 },
    colors: [
      {
        name: 'Matte Black',
        hex: '#18181B',
        images: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85&bri=-6',
        ],
      },
      {
        name: 'Silver Frost',
        hex: '#CBD5E1',
        images: [
          'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Midnight Blue',
        hex: '#1D4ED8',
        images: [
          'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'Over-ear Bluetooth headphones with active noise cancellation and a 30-hour battery.',
  },
  {
    id: '4',
    title: 'Apple Watch SE GPS (44 mm) with Midnight Sport Band',
    brand: 'Apple',
    price: 349,
    category: 'electronics',
    rating: 4.6,
    totalRatings: 3180,
    ratingBreakdown: { 5: 70, 4: 19, 3: 6, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Graphite Black',
        hex: '#0F172A',
        images: [
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85&bri=-6',
        ],
      },
      {
        name: 'Starlight White',
        hex: '#F1F5F9',
        images: [
          'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Cobalt Blue',
        hex: '#2563EB',
        images: [
          'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'Apple Watch SE with a 44 mm Retina OLED display, GPS, heart-rate notifications and a Midnight sport band.',
  },
  {
    id: '6',
    title: 'AgfaPhoto Realishot DC9200 Compact Camera – 24 MP, 4K, 10× Optical Zoom',
    brand: 'AgfaPhoto',
    price: 799,
    category: 'electronics',
    rating: 4.8,
    totalRatings: 1425,
    ratingBreakdown: { 5: 79, 4: 15, 3: 4, 2: 1, 1: 1 },
    colors: [
      {
        name: 'Classic Black',
        hex: '#111827',
        images: [
          'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85&bri=-6',
        ],
      },
      {
        name: 'Brushed Silver',
        hex: '#CBD5E1',
        images: [
          'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'Pocketable compact camera with a 24 MP sensor, 4K video recording and 10× optical zoom.',
  },
  {
    id: '8',
    title: 'realme 9 4G Smartphone – 108MP Triple Camera, 90Hz Super AMOLED',
    brand: 'realme',
    price: 999,
    category: 'electronics',
    featured: true,
    rating: 4.7,
    totalRatings: 6418,
    ratingBreakdown: { 5: 76, 4: 16, 3: 4, 2: 2, 1: 2 },
    colors: [
      {
        name: 'Pacific Blue',
        hex: '#1D4ED8',
        images: [
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Phantom Black',
        hex: '#0F172A',
        images: [
          'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Titanium Grey',
        hex: '#64748B',
        images: [
          'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'realme 9 4G with a 6.4-inch 90Hz Super AMOLED display, 108MP triple rear camera, Snapdragon 680 processor, 5000mAh battery and 33W charging.',
  },
  {
    id: '15',
    title: 'Sonic Portable Bluetooth Speaker, IP67 Waterproof, 360° Sound',
    brand: 'Sonic',
    price: 129,
    category: 'electronics',
    rating: 4.6,
    totalRatings: 2154,
    ratingBreakdown: { 5: 69, 4: 20, 3: 6, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Stealth Black',
        hex: '#1E293B',
        images: [
          'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Ocean Blue',
        hex: '#0284C7',
        images: [
          'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'A waterproof portable speaker with 360-degree sound and up to 12 hours of playback.',
  },
  {
    id: '16',
    title: 'Vertex Adjustable Aluminium Laptop Stand – Ergonomic Riser, Foldable',
    brand: 'Vertex',
    price: 59,
    category: 'electronics',
    rating: 4.7,
    totalRatings: 1876,
    ratingBreakdown: { 5: 74, 4: 18, 3: 5, 2: 2, 1: 1 },
    colors: [
      {
        name: 'Anodized Silver',
        hex: '#CBD5E1',
        images: [
          'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Space Grey',
        hex: '#475569',
        images: [
          'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'An adjustable aluminium laptop stand that raises your screen to eye level.',
  },
  {
    id: '17',
    title: 'Vertex 2.4GHz Wireless Mouse – Silent Click, Rechargeable',
    brand: 'Vertex',
    price: 39,
    category: 'electronics',
    rating: 4.5,
    totalRatings: 2940,
    ratingBreakdown: { 5: 64, 4: 23, 3: 7, 2: 3, 1: 3 },
    colors: [
      {
        name: 'Graphite Black',
        hex: '#1F2937',
        images: [
          'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Pearl White',
        hex: '#F1F5F9',
        images: [
          'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'A quiet 2.4GHz wireless mouse with a rechargeable battery and silent clicks.',
  },
  {
    id: '18',
    title: 'Pulse 10,000mAh Power Bank with USB-C Fast Charging',
    brand: 'Pulse',
    price: 49,
    category: 'electronics',
    rating: 4.6,
    totalRatings: 2610,
    ratingBreakdown: { 5: 68, 4: 21, 3: 6, 2: 3, 1: 2 },
    images: [
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=85&bri=-5',
    ],
    description: 'A 10,000mAh power bank with fast USB-C charging for phones and tablets.',
  },
  {
    id: '27',
    title: 'Sonic True Wireless Earbuds with Charging Case & Touch Controls',
    brand: 'Sonic',
    price: 149,
    category: 'electronics',
    rating: 4.6,
    totalRatings: 3915,
    ratingBreakdown: { 5: 69, 4: 20, 3: 6, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Ceramic White',
        hex: '#F8FAFC',
        images: [
          'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
      {
        name: 'Obsidian Black',
        hex: '#0F172A',
        images: [
          'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
    ],
    description: 'Compact true-wireless earbuds with a charging case, touch controls and water resistance.',
  },
  {
    id: '28',
    title: 'Vertex Full-Size Mechanical Gaming Keyboard with Backlit Keys',
    brand: 'Vertex',
    price: 159,
    category: 'electronics',
    rating: 4.7,
    totalRatings: 2430,
    ratingBreakdown: { 5: 73, 4: 18, 3: 5, 2: 2, 1: 2 },
    colors: [
      {
        name: 'Gunmetal Black',
        hex: '#111827',
        images: [
          'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
      {
        name: 'Retro White',
        hex: '#E5E7EB',
        images: [
          'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=85&bri=-5',
        ],
      },
    ],
    description: 'A full-size mechanical keyboard with backlit keys and a detachable wrist rest.',
  },

  // Home (10 products)
  {
    id: '9',
    title: 'Hearth LED Desk Lamp with Touch Dimmer & 3 Colour Modes',
    brand: 'Hearth',
    price: 69,
    category: 'home',
    rating: 4.6,
    totalRatings: 1340,
    ratingBreakdown: { 5: 69, 4: 20, 3: 6, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Matte White',
        hex: '#F1F5F9',
        images: [
          'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
      {
        name: 'Brushed Brass',
        hex: '#D97706',
        images: [
          'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
    ],
    description: 'An adjustable LED desk lamp with three colour temperatures and a touch dimmer.',
  },
  {
    id: '10',
    title: 'Hearth Handmade Ceramic Vase for Flowers & Dried Stems',
    brand: 'Hearth',
    price: 44,
    category: 'home',
    rating: 4.7,
    totalRatings: 892,
    ratingBreakdown: { 5: 73, 4: 18, 3: 5, 2: 2, 1: 2 },
    colors: [
      {
        name: 'Chalk White',
        hex: '#F8FAFC',
        images: [
          'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
      {
        name: 'Terracotta',
        hex: '#92400E',
        images: [
          'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
    ],
    description: 'A hand-glazed ceramic vase, sized for a small bouquet or dried stems.',
  },
  {
    id: '19',
    title: 'Hearth Stoneware Coffee Mug Set of 4 – Microwave & Dishwasher Safe',
    brand: 'Hearth',
    price: 36,
    category: 'home',
    rating: 4.8,
    totalRatings: 1765,
    ratingBreakdown: { 5: 78, 4: 15, 3: 4, 2: 2, 1: 1 },
    colors: [
      {
        name: 'Speckled Cream',
        hex: '#FEF3C7',
        images: [
          'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
      {
        name: 'Charcoal Glaze',
        hex: '#334155',
        images: [
          'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
    ],
    description: 'A set of four stoneware mugs that are dishwasher and microwave safe.',
  },
  {
    id: '20',
    title: 'Hearth Knitted Throw Blanket – Soft, Lightweight, for Sofa & Bed',
    brand: 'Hearth',
    price: 59,
    category: 'home',
    rating: 4.7,
    totalRatings: 1530,
    ratingBreakdown: { 5: 74, 4: 18, 3: 5, 2: 2, 1: 1 },
    colors: [
      {
        name: 'Warm Ivory',
        hex: '#F8FAFC',
        images: [
          'https://images.unsplash.com/photo-1580301762395-2764ca254704?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1616627561950-9f746e330187?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1580301762395-2764ca254704?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
      {
        name: 'Berry Rose',
        hex: '#9D174D',
        images: [
          'https://images.unsplash.com/photo-1616627561950-9f746e330187?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1580301762395-2764ca254704?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1616627561950-9f746e330187?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
    ],
    description: 'A soft, lightweight knitted throw that suits sofas, beds and cool evenings.',
  },
  {
    id: '21',
    title: 'Hearth Silent Quartz Wall Clock – 30 cm Minimal Design',
    brand: 'Hearth',
    price: 45,
    category: 'home',
    rating: 4.5,
    totalRatings: 1094,
    ratingBreakdown: { 5: 65, 4: 22, 3: 8, 2: 3, 1: 2 },
    images: [
      'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=900&q=85&bri=-4',
    ],
    description: 'A silent quartz wall clock with a minimal face and a 30 cm diameter.',
  },
  {
    id: '22',
    title: 'Hearth Matte Ceramic Plant Pot with Drainage Hole & Saucer',
    brand: 'Hearth',
    price: 26,
    category: 'home',
    rating: 4.6,
    totalRatings: 1218,
    ratingBreakdown: { 5: 69, 4: 20, 3: 6, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Terracotta Clay',
        hex: '#C2410C',
        images: [
          'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
      {
        name: 'Matte White',
        hex: '#F8FAFC',
        images: [
          'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
    ],
    description: 'A matte ceramic plant pot with a drainage hole and a matching saucer.',
  },
  {
    id: '23',
    title: 'Forge 5-Piece Stainless Steel Kitchen Knife Set with Wooden Block',
    brand: 'Forge',
    price: 189,
    category: 'home',
    rating: 4.8,
    totalRatings: 2085,
    ratingBreakdown: { 5: 79, 4: 15, 3: 4, 2: 1, 1: 1 },
    images: [
      'https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=900&q=85&bri=-4',
    ],
    description: 'A five-piece stainless steel knife set with a wooden block for safe, tidy storage.',
  },
  {
    id: '24',
    title: 'Hearth Soy Wax Scented Candle – Sandalwood, 40-Hour Burn Time',
    brand: 'Hearth',
    price: 24,
    category: 'home',
    rating: 4.6,
    totalRatings: 1620,
    ratingBreakdown: { 5: 70, 4: 19, 3: 6, 2: 3, 1: 2 },
    colors: [
      {
        name: 'Amber Glass',
        hex: '#B45309',
        images: [
          'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
      {
        name: 'Frosted Cream',
        hex: '#FEF9C3',
        images: [
          'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
    ],
    description: 'A soy wax candle with a 40-hour burn time and a warm sandalwood scent.',
  },
  {
    id: '29',
    title: 'Yogamatters Eco Everyday Yoga Mat – Ocean Green',
    brand: 'Yogamatters',
    price: 42,
    category: 'home',
    rating: 4.7,
    totalRatings: 2510,
    ratingBreakdown: { 5: 73, 4: 18, 3: 5, 2: 2, 1: 2 },
    colors: [
      {
        name: 'Teal Green',
        hex: '#0D9488',
        images: [
          'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
      {
        name: 'Charcoal Slate',
        hex: '#334155',
        images: [
          'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
    ],
    description: 'Ocean Green yoga mat made with natural tree rubber and recycled materials. It is 4 mm thick and measures 183 × 61 cm.',
  },
  {
    id: '30',
    title: 'Trailblaze Insulated Steel Water Bottle, 750 ml – Keeps Cold for 24 Hours',
    brand: 'Trailblaze',
    price: 34,
    category: 'home',
    rating: 4.7,
    totalRatings: 3104,
    ratingBreakdown: { 5: 75, 4: 17, 3: 5, 2: 2, 1: 1 },
    colors: [
      {
        name: 'Cobalt Blue',
        hex: '#2563EB',
        images: [
          'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
      {
        name: 'Matte Black',
        hex: '#111827',
        images: [
          'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85',
          'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=85&bri=-4',
        ],
      },
    ],
    description: 'A double-walled stainless steel bottle that keeps drinks cold for up to 24 hours.',
  },
];

// Verified primary-photo replacements for entries whose old image did not
// match the product category or visible color. These are real product photos.
const verifiedPhotoOverrides = {
  '2': 'https://www.cowinaudio.com/cdn/shop/files/61JWNLCx8cL._AC_SL1500_2048x.jpg?v=1760427774', // Cowin E7 ANC headphones, black
  '3': 'https://cdn.shopify.com/s/files/1/0171/0160/files/ApexCompactBackpack4.0_Black_Front_Studio_PDP_20250716_M_2.png?v=1756220514', // Troubadour Apex Compact Backpack 4.0, black
  '4': 'https://shop.switch.com.my/cdn/shop/files/Apple_Watch_SE_44mm_GPS_Midnight_Aluminum_Sport_Band_Midnight_PDP_Image_Position_1__GBEN_17f7cbcc-4c2e-4e0f-842c-aa36b695fa98.jpg?v=1726226902', // Apple Watch SE 44 mm, Midnight
  '5': 'https://www.sungait.com/cdn/shop/files/SGT806_48d3247b-d003-4353-b258-d69e49ee6b4f.png?v=1777282228&width=2048', // polarized SGT806 sunglasses
  '7': 'https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/436133/item/goods_00_436133_3x4.jpg?width=1200', // white +J 100% cotton relaxed-fit crew neck T-shirt
  '15': 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6345/6345903_sd.jpg%3BmaxHeight%3D1200%3BmaxWidth%3D1200?format=webp', // Insignia Sonic NS-SONIC20, black
  '11': 'https://down-id.img.susercontent.com/file/777264ed9d2cf4bfe20b8a19ff1bdbbf', // indigo ETERNALWORKS trucker jacket
  '12': 'https://www.meriwoollayers.com/cdn/shop/products/MOUNI-BEANIEKNIT-CHGRY-Picture-1.jpg?v=1630106076', // charcoal grey ribbed knit beanie
  '13': 'https://viviblu.com.au/cdn/shop/files/FRK_BLK_02.jpg?v=1773100260', // black canvas low-top sneaker
  '6': 'https://www.agfaphoto-gtc.com/819-large_default/digital-camera-agfaphoto-realishot-dc9200-10x-optical-zoom.jpg', // Official AgfaPhoto DC9200 product image
  '8': 'https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/251587_dxtift.png', // realme 9 4G, Stargaze White
  '14': 'https://www.houseofblanks.com/cdn/shop/files/ClassicPullover_HeatherGrey_01.jpg?v=1726242287&width=1445', // House of Blanks heather-grey pullover
  '25': 'https://braun-bueffel.com/cdn/shop/files/AREZZO-81424-682-010Kopie.webp?v=1725436953&width=2000', // black six-card bifold wallet
  '26': 'https://cottonon.com/dw/image/v2/BBDS_PRD/on/demandware.static/-/Sites-catalog-master-men/default/dw2842bf55/3610318/3610318-21-2.jpg?sh=960&sm=fit&sw=640', // three-pack crew socks
  '16': 'https://media.s-bol.com/6pR9408ng3kn/yPMExvz/550x615.jpg', // silver adjustable laptop stand
  '17': 'https://images.unsplash.com/photo-1707592691247-5c3a1c7ba0e3?auto=format&fit=crop&w=1200&q=85', // black wireless mouse
  '29': 'https://www.yogamatters.com/cdn/shop/files/yogamatters-eco-everyday-ocean-green-yoga-mat.jpg?v=1721123061&width=1100', // teal yoga mat
  '20': 'https://www.ikea.com.tw/dairyfarm/tw/images/470/1147029_PE883224_S5.jpg', // off-white knitted throw blanket
};

// Product-only galleries. Every image in each set is tied to the same model
// and color; products without a verified set use just their primary image.
const verifiedGalleryOverrides = {
  '7': [
    'https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/436133/item/goods_00_436133_3x4.jpg?width=1200',
    'https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/436133/sub/goods_436133_sub1_3x4.jpg?width=1200',
    'https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/436133/sub/goods_436133_sub2_3x4.jpg?width=1200',
    'https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/436133/sub/goods_436133_sub3_3x4.jpg?width=1200',
    'https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/436133/sub/goods_436133_sub4_3x4.jpg?width=1200',
    'https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/436133/sub/goods_436133_sub5_3x4.jpg?width=1200',
    'https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/436133/sub/goods_436133_sub6_3x4.jpg?width=1200',
    'https://image.uniqlo.com/UQ/ST3/WesternCommon/imagesgoods/436133/sub/goods_436133_sub13_3x4.jpg?width=1200',
  ],
  '12': [
    'https://www.meriwoollayers.com/cdn/shop/products/MOUNI-BEANIEKNIT-CHGRY-Picture-1.jpg?v=1630106076',
    'https://www.meriwoollayers.com/cdn/shop/products/MOUNI-BEANIEKNIT-CHGRY-Picture-2.jpg?v=1630105955&width=1080',
    'https://www.meriwoollayers.com/cdn/shop/products/MOUNI-BEANIEKNIT-CHGRY-Picture-3.jpg?v=1630105195&width=1080',
  ],
};

const verifiedPhotoFallbacks = {
  '6': 'https://www.kamera-express.nl/media/d430342e-620d-482f-a18e-be157cfb8b80/agfaphoto-dc9200-zwart.jpg',
  '20': 'https://file.app.ikea.cn/cn/en/images/products/ingabritta-throw-off-white__0603310_pe680745_s5.jpg',
};

const productsWithoutColorOptions = new Set(['15', '16', '17', '28', '9', '10', '19', '21', '24', '22', '30', '29']);
const productsWithSingleColorCarousels = new Set(['17', '28']);

// Both variants and the multi-angle blue gallery are from the same verified
// Decathlon Jogflow 150 Breathe model. Do not infer color from CSS/tinting.
const verifiedColorVariants = {
  '1': [
    {
      name: 'Breathe Red',
      hex: '#D71920',
      images: ['https://contents.mediadecathlon.com/p3026657/97aa670e8b8a5de5574217dc51910a00/p3026657.jpg?f=1200x0&format=auto&quality=85'],
    },
    {
      name: 'Breathe Blue',
      hex: '#1769AA',
      images: [
        'https://contents.mediadecathlon.com/p3098060/8c30963c12219d6d6957bbea184cb4a1/p3098060.jpg?f=1200x0&format=auto&quality=85',
        'https://contents.mediadecathlon.com/p3098059/59f4bdd266f99e9242234d5eaf22b399/p3098059.jpg?f=1200x0&format=auto&quality=85',
        'https://contents.mediadecathlon.com/p3098057/59496abf0095562c835d1c5d4120f5a6/p3098057.jpg?f=1200x0&format=auto&quality=85',
        'https://contents.mediadecathlon.com/p3098062/cb980c270fe22ddeb09b245bcf418822/p3098062.jpg?f=1200x0&format=auto&quality=85',
        'https://contents.mediadecathlon.com/p3098065/82d0cd487ff6080a980ebba5ff67c9e2/p3098065.jpg?f=1200x0&format=auto&quality=85',
      ],
    },
  ],
  '2': [
    {
      name: 'Black',
      hex: '#171717',
      images: [
        'https://www.cowinaudio.com/cdn/shop/files/61JWNLCx8cL._AC_SL1500_2048x.jpg?v=1760427774',
        'https://www.cowinaudio.com/cdn/shop/files/e7-active-noise-cancelling-headphones-wireless-50-bluetooth-headphones-with-rich-bass-headphone-cowinaudio-black-346833.jpg?v=1760429431',
        'https://www.cowinaudio.com/cdn/shop/files/71Gj3w1F9KL._AC_SL1500.jpg?v=1760427774',
        'https://www.cowinaudio.com/cdn/shop/files/71VsaVMSsRL._AC_SL1500.jpg?v=1760427774',
        'https://www.cowinaudio.com/cdn/shop/files/61a1qbzukbL._AC_SL1500.jpg?v=1760427774',
      ],
    },
    {
      name: 'Red',
      hex: '#C9252C',
      images: [
        'https://www.cowinaudio.com/cdn/shop/files/e7-active-noise-cancelling-headphones-wireless-50-bluetooth-headphones-with-rich-bass-headphone-cowinaudio-red-562743.jpg?v=1760427774',
        'https://www.cowinaudio.com/cdn/shop/files/e7-active-noise-cancelling-headphones-wireless-50-bluetooth-headphones-with-rich-bass-headphone-cowinaudio-406089.jpg?v=1760427774',
        'https://www.cowinaudio.com/cdn/shop/files/e7-active-noise-cancelling-headphones-wireless-50-bluetooth-headphones-with-rich-bass-headphone-cowinaudio-557757.jpg?v=1760427774',
        'https://www.cowinaudio.com/cdn/shop/files/e7-active-noise-cancelling-headphones-wireless-50-bluetooth-headphones-with-rich-bass-headphone-cowinaudio-950499.jpg?v=1760427774',
      ],
    },
  ],
  '3': [
    {
      name: 'Black',
      hex: '#171717',
      images: [
        'https://cdn.shopify.com/s/files/1/0171/0160/files/ApexCompactBackpack4.0_Black_Front_Studio_PDP_20250716_M_2.png?v=1756220514',
        'https://cdn.shopify.com/s/files/1/0171/0160/files/ApexCompactBackpack4.0_Black_Back_Studio_PDP_20250716_M_3.png?v=1756220514&width=2560',
      ],
    },
    {
      name: 'Basalt Blue',
      hex: '#344A63',
      images: [
        'https://cdn.shopify.com/s/files/1/0171/0160/files/ApexCompactBackpack4.0_Basalt_Front_Studio_PDP_20250716_M_2.png?v=1756220635&width=1200',
        'https://cdn.shopify.com/s/files/1/0171/0160/files/Apex_4.0_Studio_Combo_Compact_Basalt_W.jpg?v=1757340657&width=1920',
      ],
    },
  ],
  '5': [
    {
      name: 'Black Frame, Blue Mirror',
      hex: '#20252B',
      images: [
        'https://www.sungait.com/cdn/shop/files/SGT806_48d3247b-d003-4353-b258-d69e49ee6b4f.png?v=1777282228&width=2048',
        'https://www.sungait.com/cdn/shop/files/6J8_1.png?v=1776136846&width=2048',
        'https://www.sungait.com/cdn/shop/files/IMG_9046-2.jpg?v=1776906287&width=2048',
      ],
    },
  ],
  '7': [
    {
      name: 'White',
      hex: '#F8FAFC',
      images: [
        'https://images.thekoreanfashion.com/rend/w1200/Pure-Cotton-Crew-Neck-T-shirt-The-Korean-Fashion-2-01KKXM44JVXM-1.webp',
        'https://images.thekoreanfashion.com/rend/w1200/Pure-Cotton-Crew-Neck-T-shirt-The-Korean-Fashion-6-01KKXM44JVXM-5.jpg',
      ],
    },
    {
      name: 'Black',
      hex: '#171717',
      images: [
        'https://images.thekoreanfashion.com/rend/w1200/Pure-Cotton-Crew-Neck-T-shirt-The-Korean-Fashion-3-01KKXM44JVXM-2.webp',
        'https://images.thekoreanfashion.com/rend/w1200/Pure-Cotton-Crew-Neck-T-shirt-The-Korean-Fashion-7-01KKXM44JVXM-6.jpg',
      ],
    },
    {
      name: 'Grey',
      hex: '#6B7280',
      images: ['https://images.thekoreanfashion.com/rend/w1200/Pure-Cotton-Crew-Neck-T-shirt-The-Korean-Fashion-4-01KKXM44JVXM-3.webp'],
    },
  ],
  '12': [
    {
      name: 'Charcoal Grey',
      hex: '#475569',
      images: ['https://www.meriwoollayers.com/cdn/shop/products/MOUNI-BEANIEKNIT-CHGRY-Picture-1.jpg?v=1630106076'],
    },
    {
      name: 'Black',
      hex: '#171717',
      images: ['https://www.meriwoollayers.com/cdn/shop/products/MOUNI-BEANIEKNIT-BLK-Picture-1.jpg?v=1630105387'],
    },
    {
      name: 'Rust',
      hex: '#9A4B2A',
      images: ['https://www.meriwoollayers.com/cdn/shop/products/MOUNI-BEANIEKNIT-RUST-Picture-1.jpg?v=1630105380'],
    },
  ],
  '11': [
    {
      name: 'Stellar Indigo',
      hex: '#315A80',
      images: [
        'https://down-id.img.susercontent.com/file/777264ed9d2cf4bfe20b8a19ff1bdbbf',
        'https://down-id.img.susercontent.com/file/8b9732ee253c82281840738540d3aa0d',
        'https://down-id.img.susercontent.com/file/4430926a4292e99fdb12dc67ba7c6c6e',
        'https://down-id.img.susercontent.com/file/f22ec5ce8e4449d4ee4317e2016a9358',
        'https://down-id.img.susercontent.com/file/b62dd9af847d1ee81662b528dc29d8cb',
        'https://down-id.img.susercontent.com/file/id-11134207-81ztj-msl7ow56016p0a',
      ],
    },
  ],
  '14': [
    {
      name: 'Heather Grey',
      hex: '#9CA3AF',
      images: [
        'https://www.houseofblanks.com/cdn/shop/files/ClassicPullover_HeatherGrey_01.jpg?v=1726242287&width=1445',
        'https://www.houseofblanks.com/cdn/shop/files/ClassicPullover_HeatherGrey_02.jpg?v=1726242287&width=1445',
        'https://www.houseofblanks.com/cdn/shop/files/HOB_HeatherGreyHoodie_110.jpg?v=1726242297&width=1445',
        'https://www.houseofblanks.com/cdn/shop/files/HOB_HeatherGreyHoodie_115.jpg?v=1726242297&width=1445',
      ],
    },
  ],
  '25': [
    {
      name: 'Black',
      hex: '#171717',
      images: [
        'https://braun-bueffel.com/cdn/shop/files/81424-682-010-arezzo-rfid-gedlboerse-s-6cs-schwarz-1.webp?v=1717592781&width=1500',
        'https://braun-bueffel.com/cdn/shop/files/81424-682-010-arezzo-rfid-gedlboerse-s-6cs-schwarz-2.webp?v=1717592826&width=1500',
        'https://braun-bueffel.com/cdn/shop/files/81424-682-010-arezzo-rfid-gedlboerse-s-6cs-schwarz-3.webp?v=1717592826&width=1500',
        'https://braun-bueffel.com/cdn/shop/files/81424-682-010-arezzo-rfid-gedlboerse-s-6cs-schwarz-4.webp?v=1717592826&width=1500',
      ],
    },
    {
      name: 'Brown',
      hex: '#76523A',
      images: ['https://braun-bueffel.com/cdn/shop/files/81424-682-020-arezzo-rfid-gedlboerse-s-6cs-braun-1.webp?v=1717592940&width=1260'],
    },
    {
      name: 'Tobacco',
      hex: '#8B5A32',
      images: ['https://braun-bueffel.com/cdn/shop/files/81424-682-060-arezzo-rfid-gedlboerse-s-6cs-tabak-1.webp?v=1717593452&width=1260'],
    },
  ],
  '26': [
    {
      name: 'Grey Marle / White / Black Pack',
      hex: '#64748B',
      images: [
        'https://cottonon.com/dw/image/v2/BBDS_PRD/on/demandware.static/-/Sites-catalog-master-men/default/dw2842bf55/3610318/3610318-21-2.jpg?sh=960&sm=fit&sw=640',
        'https://cottonon.com/dw/image/v2/BBDS_PRD/on/demandware.static/-/Sites-catalog-master-men/default/dw2842bf55/3610318/3610318-21-1.jpg?sh=960&sm=fit&sw=640',
        'https://cottonon.com/dw/image/v2/BBDS_PRD/on/demandware.static/-/Sites-catalog-master-men/default/dw2842bf55/3610318/3610318-21-3.jpg?sh=960&sm=fit&sw=640',
      ],
    },
  ],
  '4': [
    {
      name: 'Midnight',
      hex: '#202329',
      images: [
        'https://shop.switch.com.my/cdn/shop/files/Apple_Watch_SE_44mm_GPS_Midnight_Aluminum_Sport_Band_Midnight_PDP_Image_Position_1__GBEN_17f7cbcc-4c2e-4e0f-842c-aa36b695fa98.jpg?v=1726226902&width=823',
        'https://shop.switch.com.my/cdn/shop/files/Apple_Watch_SE_44mm_GPS_Midnight_Aluminum_Sport_Band_Midnight_PDP_Image_Position_2__GBEN_50beb6f9-577f-4775-88db-ee4c84508f81.jpg?v=1726226905&width=823',
        'https://shop.switch.com.my/cdn/shop/files/Apple_Watch_SE_44mm_GPS_Midnight_Aluminum_Sport_Band_Midnight_PDP_Image_Position_3__GBEN_1c9061c1-aada-4dc5-bbbc-38891b3f2274.jpg?v=1726226907&width=823',
        'https://shop.switch.com.my/cdn/shop/files/Apple_Watch_SE_44mm_GPS_Midnight_Aluminum_Sport_Band_Midnight_PDP_Image_Position_4__GBEN_bee9918d-1f7b-4b3c-af47-4285cd07afd2.jpg?v=1726226910&width=823',
      ],
    },
  ],
  '6': [
    {
      name: 'Black',
      hex: '#161616',
      images: [
        'https://www.agfaphoto-gtc.com/819-large_default/digital-camera-agfaphoto-realishot-dc9200-10x-optical-zoom.jpg',
        'https://www.kamera-express.nl/media/f554563e-e0c2-4d11-839d-2ca4380e50ae/agfaphoto-dc9200-zwart.jpg',
        'https://www.kamera-express.nl/media/388beaa9-4b87-40a6-8688-6f1cd4f9ee88/agfaphoto-dc9200-zwart.jpg',
      ],
    },
    {
      name: 'Grey',
      hex: '#A8A8A8',
      images: ['https://www.agfaphoto-gtc.com/829-large_default/appareil-photo-numerique-agfaphoto-realishot-dc9200-zoom-optique-10x.jpg'],
    },
  ],
  '8': [
    {
      name: 'Stargaze White',
      hex: '#F5F5F5',
      images: ['https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/251587_dxtift.png'],
    },
    {
      name: 'Meteor Black',
      hex: '#242424',
      images: ['https://static.jazp.com/uploads_700x600/202208/316e14587384fd5f1b3146999baab74b.jpeg'],
    },
  ],
};

/** Normalizes each product to one verified primary photograph. */
export const products = catalogue.map((product) => {
  const colors = verifiedColorVariants[product.id] ?? [];
  const image = verifiedPhotoOverrides[product.id] ?? colors[0]?.images[0] ?? product.images?.[0] ?? product.colors?.[0]?.images?.[0];
  const previousColorGallery = product.colors?.[0]?.images ?? [];
  const singleColorGallery = productsWithSingleColorCarousels.has(product.id)
    ? [image, ...previousColorGallery.filter((photo) => photo !== image && !photo.includes('&bri='))]
    : null;
  const gallery = productsWithSingleColorCarousels.has(product.id)
    ? singleColorGallery
    : verifiedGalleryOverrides[product.id] ?? (colors[0]?.images?.length > 1 ? colors[0].images : [image]);
  const images = [image, ...gallery.filter((photo) => photo !== image)];

  return {
    ...product,
    image,
    imageFallback: verifiedPhotoFallbacks[product.id] ?? null,
    images,
    // Keep the current listing photo and default gallery intact, while making
    // the previous color-specific galleries available when shoppers select one.
    colors: productsWithoutColorOptions.has(product.id) ? [] : verifiedColorVariants[product.id] ?? product.colors ?? [],
    reviewsCount: (reviewsByProduct[product.id] ?? []).length,
  };
}).sort((a, b) => {
  const galleryPriority = (product) =>
    product.images.length +
    product.colors.length +
    product.colors.reduce((total, color) => total + (color.images?.length ?? 0), 0);

  return galleryPriority(b) - galleryPriority(a);
});

export const BRANDS = [...new Set(products.map((p) => p.brand))].sort();

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating-desc', label: 'Top rated' },
];

export function getProduct(id) {
  return products.find((product) => product.id === String(id));
}

/** Parses the `price` URL param, e.g. "0-1000", into a clamped { min, max } range. */
export function parsePriceParam(value) {
  const match = typeof value === 'string' ? value.match(/^(\d+)-(\d+)$/) : null;
  if (!match) return { min: 0, max: MAX_PRICE };

  let min = Math.min(Number(match[1]), MAX_PRICE);
  let max = Math.min(Number(match[2]), MAX_PRICE);
  if (min > max) [min, max] = [max, min];
  return { min, max };
}

/** Parses the `brand` URL param, e.g. "Sonic,Vertex", keeping only known brands. */
export function parseBrandsParam(value) {
  if (typeof value !== 'string' || value === '') return [];
  const requested = value.split(',').map((b) => b.trim());
  return BRANDS.filter((brand) => requested.includes(brand));
}

/** Validates the `sort` URL param, falling back to the default order. */
export function parseSortParam(value) {
  return SORT_OPTIONS.some((option) => option.value === value) ? value : 'featured';
}

/** Filters by search text, category, brands and price range. An empty brands list means all brands. */
export function filterProducts(list, { q = '', category = 'all', brands = [], min = 0, max = MAX_PRICE } = {}) {
  const term = q.trim().toLowerCase();

  return list.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category;
    const matchesBrand = brands.length === 0 || brands.includes(product.brand);
    const matchesPrice = product.price >= min && product.price <= max;
    const matchesSearch =
      !term ||
      product.title.toLowerCase().includes(term) ||
      product.category.includes(term) ||
      product.brand.toLowerCase().includes(term);

    return matchesCategory && matchesBrand && matchesPrice && matchesSearch;
  });
}

/** Returns a new array sorted by the given option. The original list is never mutated. */
export function sortProducts(list, sort = 'featured') {
  const copy = [...list];
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return copy.sort((a, b) => b.rating - a.rating || a.price - b.price);
    default:
      return copy;
  }
}
