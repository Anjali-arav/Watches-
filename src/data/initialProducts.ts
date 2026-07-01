import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'chrono-elite-gold',
    name: 'Chrono Elite Smartwatch',
    brand: 'Chrono Luxe',
    description: 'The ultimate marriage of classical high-society aesthetics and cutting-edge digital horology. Crafted with a premium 18k yellow-gold plated steel bezel and aerospace titanium body, the Chrono Elite Smartwatch features a vivid always-on AMOLED touchscreen, advanced biometrics tracking, tactile haptic crown, and seamless multi-device syncing, all wrapped in a timeless luxury chassis.',
    price: 85000,
    originalPrice: 95000,
    discountBadge: '10% OFF',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Chrono Luxe',
      material: '18K Yellow Gold Plated Bezel & Aerospace Titanium',
      dialType: '1.43" Always-On AMOLED Display with Sapphire Crystal',
      strapType: 'President Gold Oyster Link with Smart Sensor integration',
      waterResistance: '50m (5 ATM) Swim-proof'
    },
    category: 'Smart',
    inventory: 15,
    reviews: [
      {
        id: 'rev-1-1',
        username: 'Vikram Singh',
        rating: 5,
        date: '2026-06-15',
        comment: 'Absolutely legendary. Having real gold craftsmanship coupled with a flawless smartwatch experience is the ultimate statement. Truly a masterpiece of modern wearable tech.'
      },
      {
        id: 'rev-1-2',
        username: 'Rohan Mehra',
        rating: 5,
        date: '2026-06-28',
        comment: 'Received many compliments in my corporate meetings. Absolute masterpiece by Chrono Luxe.'
      }
    ]
  },
  {
    id: 'royal-classic-silver',
    name: 'Royal Classic Silver',
    brand: 'Vanguard',
    description: 'Refined elegance for the modern gentleman. The Royal Classic Silver matches a surgical-grade 316L stainless steel band with a deep-brushed silver dial. Its scratch-resistant sapphire crystal casing guarantees durability, while its automatic self-winding movement is a testament to classical watch design.',
    price: 65000,
    originalPrice: 75000,
    discountBadge: '13% OFF',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Vanguard',
      material: 'Surgical Grade 316L Stainless Steel',
      dialType: 'Classic Guilloché Silver Dial',
      strapType: 'Five-link Jubilee Stainless Steel Bracelet',
      waterResistance: '50m (5 ATM)'
    },
    category: 'Silver',
    inventory: 24,
    reviews: [
      {
        id: 'rev-2-1',
        username: 'Anya Sharma',
        rating: 5,
        date: '2026-05-20',
        comment: 'Simple, pristine, and incredibly sharp. Perfect for both formal and business casual events.'
      }
    ]
  },
  {
    id: 'titan-premium-black',
    name: 'Titan Premium Black',
    brand: 'Titan',
    description: 'A dark titan of craftsmanship. Boasting a matte black diamond-like carbon (DLC) coating, this watch is as tough as it is stylish. The minimalist carbon black face features subtle metallic grey indexes and premium Japanese automatic sweeping movement, ensuring complete discretion and peerless performance.',
    price: 45000,
    originalPrice: 55000,
    discountBadge: '18% OFF',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Titan',
      material: 'Black Matte Diamond-Like Carbon (DLC) Steel',
      dialType: 'Minimalist Stealth Black Dial',
      strapType: 'Reinforced Comfort-Fit Matte Rubber/Steel Link Hybrid',
      waterResistance: '200m (20 ATM)'
    },
    category: 'Black',
    inventory: 10,
    reviews: [
      {
        id: 'rev-3-1',
        username: 'Kabir Dev',
        rating: 4,
        date: '2026-06-11',
        comment: 'Outstanding stealth aesthetic. The DLC finish resists scratches beautifully.'
      }
    ]
  },
  {
    id: 'ocean-blue-luxury',
    name: 'Ocean Blue Luxury',
    brand: 'Mariner',
    description: 'Inspired by maritime exploration, the Ocean Blue Luxury is a high-performance diving watch that transitions effortlessly to high-society events. Features an anodized navy-blue rotating ceramic bezel, a beautiful textured marine-pattern dial, and sweeping self-winding mechanical caliber.',
    price: 72000,
    originalPrice: 80000,
    discountBadge: '10% OFF',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Mariner',
      material: 'Beveled Stainless Steel with Ceramic Bezel Inserts',
      dialType: 'Deep Oceanic Blue Sunray with Super-LumiNova markers',
      strapType: 'Polished Stainless Steel Diver Extension Clasp Band',
      waterResistance: '300m (30 ATM)'
    },
    category: 'Classic',
    inventory: 18,
    reviews: [
      {
        id: 'rev-4-1',
        username: 'Amit Patel',
        rating: 5,
        date: '2026-04-18',
        comment: 'A true professional diving watch that pairs elegantly with tailored suits. The blue ceramic bezel catches light like water.'
      }
    ]
  },
  {
    id: 'diamond-edge-watch',
    name: 'Diamond Edge Watch',
    brand: 'Majesty',
    description: 'Uncompromising luxury and glamour. The Diamond Edge features carefully integrated round-cut brilliant diamond accents framing an architectural silver dial. Ideal for red-carpet events or black-tie occasions, this watch is a stellar jewelry piece as well as a precise chronological instrument.',
    price: 95000,
    originalPrice: 105000,
    discountBadge: '9% OFF',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Majesty',
      material: 'White Gold Finish Steel with Selected Crystal Diamond Accents',
      dialType: 'Prismatic Diamond Dust Silver Dial',
      strapType: 'High-Polish Platinum-Finish Luxury Bracelet',
      waterResistance: '30m (3 ATM)'
    },
    category: 'Gold',
    inventory: 5,
    reviews: [
      {
        id: 'rev-5-1',
        username: 'Priyanka Sen',
        rating: 5,
        date: '2026-06-30',
        comment: 'Absolutely dazzling. The diamonds shine with so much brilliance. Worth every rupee!'
      }
    ]
  },
  {
    id: 'classic-leather-pro',
    name: 'Classic Leather Pro',
    brand: 'Geneva',
    description: 'The epitome of classical heritage. Pairing an ultra-slim 18k rose-gold-washed watch case with a genuine full-grain dark brown alligator leather strap, the Geneva Classic Leather Pro offers comfortable daily wear and an unmatched vintage vibe. An understated statement of class.',
    price: 35000,
    originalPrice: 42000,
    discountBadge: '16% OFF',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Geneva',
      material: 'Rose-Gold PVD Coated Case',
      dialType: 'Cream White Opaline with Arabic Numerals',
      strapType: 'Genuine Brown Alligator Grain Leather with Tang Clasp',
      waterResistance: '30m (3 ATM)'
    },
    category: 'Classic',
    inventory: 30,
    reviews: [
      {
        id: 'rev-6-1',
        username: 'Siddharth Roy',
        rating: 5,
        date: '2026-03-05',
        comment: 'Extremely lightweight and elegant. Fits under shirt cuffs effortlessly.'
      }
    ]
  },
  {
    id: 'midnight-steel-watch',
    name: 'Midnight Steel Watch',
    brand: 'Nero',
    description: 'Machined from high-grade aerospace carbon steel, the Midnight Steel watch is built for endurance and visual dominance. Featuring a deep anthracite grey dial with gold-accent hands, chronometric sub-dials, and automatic Swiss movement, this timepiece is both rugged and exceptionally luxury.',
    price: 58000,
    originalPrice: 65000,
    discountBadge: '10% OFF',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Nero',
      material: 'Gunmetal PVD Coated Stainless Steel',
      dialType: 'Anthracite Triple-Subdial Chronograph Face',
      strapType: 'Brushed Gunmetal Solid Link Bracelet',
      waterResistance: '100m (10 ATM)'
    },
    category: 'Black',
    inventory: 12,
    reviews: [
      {
        id: 'rev-7-1',
        username: 'Arjun Khanna',
        rating: 4,
        date: '2026-06-25',
        comment: 'Excellent sport style. The triple dials are highly legible and the dark grey steel is incredible.'
      }
    ]
  },
  {
    id: 'vintage-collection',
    name: 'Vintage Collection',
    brand: 'Heritage',
    description: 'A nostalgic tribute to historical horology. The Heritage Vintage watch features double-domed retro sapphire glass, hand-stitched tan calfskin leather, and a mechanical winding mechanism that connects you directly to the roots of professional timekeeping.',
    price: 40000,
    originalPrice: 48000,
    discountBadge: '16% OFF',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Heritage',
      material: 'Distressed Solid Brass Coated Alloy',
      dialType: 'Parchment Cream Dial with Retro Hands',
      strapType: 'Hand-Stitched Italian Tan Calfskin Leather',
      waterResistance: '30m (3 ATM)'
    },
    category: 'Classic',
    inventory: 8,
    reviews: [
      {
        id: 'rev-8-1',
        username: 'Karan Johar',
        rating: 5,
        date: '2026-05-15',
        comment: 'Absolutely love the hand-wound mechanical feel. True vintage charm.'
      }
    ]
  },
  {
    id: 'sapphire-premium-watch',
    name: 'Sapphire Premium Watch',
    brand: 'Vanguard',
    description: 'The pinnacle of clarity. Framed in high-durability brushed silver steel with sapphire exhibition backing, the Sapphire Premium lets you peek directly into its complex, flawless Swiss mechanical engine. Its sunray deep silver dial adds supreme balance and executive refinement.',
    price: 88000,
    originalPrice: 98000,
    discountBadge: '10% OFF',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Vanguard',
      material: '316L Stainless Steel with Sapphire Exhibition Back',
      dialType: 'Sunray Silver with Applied Polished Markers',
      strapType: 'Polished Center-Link Oyster Bracelet',
      waterResistance: '100m (10 ATM)'
    },
    category: 'Silver',
    inventory: 14,
    reviews: [
      {
        id: 'rev-9-1',
        username: 'Nikhil Kapoor',
        rating: 5,
        date: '2026-06-19',
        comment: 'Exquisite look, sapphire glass is totally scratchproof. It survived a heavy bump on a granite wall with zero marks!'
      }
    ]
  },
  {
    id: 'executive-gold-series',
    name: 'Executive Gold Series',
    brand: 'Chrono Luxe',
    description: 'For those who lead. The Executive Gold Series has a solid design that captures attention immediately. Boasting a heavy-carat yellow-gold finish with contrast jet black bezel inserts, a day-date complication, and unmatched prestige, it is the ultimate expression of success.',
    price: 99000,
    originalPrice: 110000,
    discountBadge: '10% OFF',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Chrono Luxe',
      material: 'Heavy Gold PVD Coated Case and Band',
      dialType: 'Fluted Gold Dial with Day-Date Display',
      strapType: 'Solid Link President Gold Band',
      waterResistance: '100m (10 ATM)'
    },
    category: 'Gold',
    inventory: 7,
    reviews: [
      {
        id: 'rev-10-1',
        username: 'Aditya Birla',
        rating: 5,
        date: '2026-04-25',
        comment: 'An executive watch that turns heads. Extremely elegant fluted bezel.'
      }
    ]
  },
  {
    id: 'apex-tactical-smart',
    name: 'Apex Tactical Smart',
    brand: 'Vanguard',
    description: 'Engineered for the extreme adventurer and tech connoisseur. The Apex Tactical Smartwatch combines bulletproof carbon fiber construction with military-grade GPS navigation, altimeter-barometer sensors, real-time tactical overlays, and an incredible 21-day solar-enhanced battery life.',
    price: 78000,
    originalPrice: 88000,
    discountBadge: '11% OFF',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Vanguard',
      material: 'Military-Grade Carbon Fiber & Titanium',
      dialType: 'Transflective Solar-Charging Touch Display',
      strapType: 'Tactical Reinforced Nylon Webbing Strap',
      waterResistance: '100m (10 ATM)'
    },
    category: 'Smart',
    inventory: 14,
    reviews: [
      {
        id: 'rev-11-1',
        username: 'Devendra J.',
        rating: 5,
        date: '2026-06-20',
        comment: 'The GPS tracking is insanely precise and the solar charging actually works on long treks. Super solid build!'
      }
    ]
  },
  {
    id: 'aurora-rose-gold',
    name: 'Aurora Rose Gold',
    brand: 'Majesty',
    description: 'A breathtaking symphony of light and luxury. The Aurora Rose Gold is crafted from bespoke 18k rose gold alloys, offering a warm, captivating hue. Embellished with a natural mother-of-pearl dial and a bezel inset with fine-cut diamonds, it is an heirloom-quality creation.',
    price: 92000,
    originalPrice: 102000,
    discountBadge: '10% OFF',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Majesty',
      material: '18K Everose Gold alloy with Crystal Accents',
      dialType: 'Natural Pink Mother-of-Pearl with Diamond Hour Markers',
      strapType: 'President Everose Three-Link Bracelet',
      waterResistance: '50m (5 ATM)'
    },
    category: 'Gold',
    inventory: 8,
    reviews: [
      {
        id: 'rev-12-1',
        username: 'Sonia Kapoor',
        rating: 5,
        date: '2026-05-18',
        comment: 'This is the most elegant rose gold watch I have ever laid my eyes on. The mother of pearl dial shimmers beautifully.'
      }
    ]
  },
  {
    id: 'obsidian-stealth-chrono',
    name: 'Obsidian Stealth Chrono',
    brand: 'Nero',
    description: 'The pinnacle of covert design and active precision. Boasting a polished crystalline obsidian-like DLC coating, this high-performance racing chronograph features an integrated telemetry tachymeter, high-vibration quartz movement, and double-domed anti-reflective sapphire crystal for absolute visibility.',
    price: 52000,
    originalPrice: 60000,
    discountBadge: '13% OFF',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Nero',
      material: 'Polished Obsidian Diamond-Like Carbon Steel',
      dialType: 'Luminescent Racing Quad-Subdial Tachymeter',
      strapType: 'Interwoven Stainless Steel Mesh Milanese Black Band',
      waterResistance: '100m (10 ATM)'
    },
    category: 'Black',
    inventory: 11,
    reviews: [
      {
        id: 'rev-13-1',
        username: 'Rithvik Roy',
        rating: 4,
        date: '2026-06-12',
        comment: 'Pure stealth design. It is lightweight yet feels incredibly rugged on the wrist.'
      }
    ]
  },
  {
    id: 'classic-platinum-perpetual',
    name: 'Classic Platinum Perpetual',
    brand: 'Geneva',
    description: 'A monumental mechanical achievement that never requires winding. Made from solid platinum with an exhibition backing, this timepiece features a perpetual calendar showing the date, day, month, and moon phase with complete mechanical autonomy, powered by our custom sweeping rotor movement.',
    price: 98000,
    originalPrice: 115000,
    discountBadge: '15% OFF',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Geneva',
      material: 'Solid 950 Platinum with Exhibition Sapphire Caseback',
      dialType: 'Classic Grand Feu Enamel Dial with Moonphase Complication',
      strapType: 'Hand-stitched Midnight Blue Alligator Leather Strap',
      waterResistance: '30m (3 ATM)'
    },
    category: 'Classic',
    inventory: 5,
    reviews: [
      {
        id: 'rev-14-1',
        username: 'Vikram Seth',
        rating: 5,
        date: '2026-04-10',
        comment: 'A true horological marvel. The perpetual movement works flawlessly. Platinum weight feels superb.'
      }
    ]
  },
  {
    id: 'cyber-smart-sport',
    name: 'Cyber Smart Sport',
    brand: 'Titan',
    description: 'A futuristic lifestyle smart wearable designed for the modern high-performance user. Offering an aerodynamic liquid-silicone body, integrated virtual fitness coaching, deep biometrics feedback, wireless charging, and full voice command compatibility with smart home integration.',
    price: 42000,
    originalPrice: 48000,
    discountBadge: '12% OFF',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80'
    ],
    specifications: {
      brand: 'Titan',
      material: 'Anodized Space Aluminium & Hypoallergenic Liquid Silicone',
      dialType: 'Dynamic Customizable Always-on OLED Screen',
      strapType: 'Comfort-Fit High-Aeration Sport Strap',
      waterResistance: '50m (5 ATM) Swim-safe'
    },
    category: 'Smart',
    inventory: 20,
    reviews: [
      {
        id: 'rev-15-1',
        username: 'Meera N.',
        rating: 5,
        date: '2026-06-14',
        comment: 'Unbelievably comfortable strap, battery lasts nearly a week, and fitness tracking metrics are incredibly in-depth. Excellent value.'
      }
    ]
  }
];
