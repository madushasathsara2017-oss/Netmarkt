// products.js — NEXMART Full Product Catalog

const CATEGORIES = {
  "Electronics": {
    icon: "⚡",
    sub: ["All Electronics", "Audio", "Wearables", "Computing", "Cameras", "Gaming", "Phones"]
  },
  "Fashion": {
    icon: "👗",
    sub: ["All Fashion", "Men's Wear", "Women's Wear", "Casual", "Formal", "Sportswear"]
  },
  "Footwear": {
    icon: "👟",
    sub: ["All Footwear", "Sneakers", "Boots", "Sandals", "Sports", "Formal Shoes"]
  },
  "Bags": {
    icon: "👜",
    sub: ["All Bags", "Backpacks", "Handbags", "Travel Bags", "Wallets"]
  },
  "Home & Living": {
    icon: "🏠",
    sub: ["All Home", "Kitchen", "Lighting", "Decor", "Bedding", "Bath"]
  },
  "Sports & Fitness": {
    icon: "💪",
    sub: ["All Sports", "Gym Equipment", "Yoga", "Outdoor", "Team Sports", "Cycling"]
  },
  "Beauty & Health": {
    icon: "✨",
    sub: ["All Beauty", "Skincare", "Haircare", "Makeup", "Wellness", "Fragrances"]
  },
  "Food & Beverages": {
    icon: "☕",
    sub: ["All Food", "Coffee & Tea", "Snacks", "Organic", "Supplements"]
  },
  "Accessories": {
    icon: "💎",
    sub: ["All Accessories", "Jewellery", "Watches", "Eyewear", "Belts & Wallets"]
  },
  "Books & Stationery": {
    icon: "📚",
    sub: ["All Books", "Fiction", "Non-Fiction", "Art & Design", "Stationery"]
  },
  "Toys & Kids": {
    icon: "🧸",
    sub: ["All Toys", "Educational", "Outdoor Play", "Board Games", "Baby Products"]
  },
  "Automotive": {
    icon: "🚗",
    sub: ["All Auto", "Car Accessories", "Tools", "Care Products"]
  }
};

const PRODUCTS = [
  // ELECTRONICS — Audio
  { id: 1, name: "Sony WH-1000XM5 Headphones", category: "Electronics", sub: "Audio", price: 54900, originalPrice: 68000, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80", description: "Industry-leading noise cancellation, 30-hour battery, multipoint connection for 2 devices simultaneously.", rating: 4.9, reviews: 2847, badge: "BEST SELLER", stock: 15, brand: "Sony", tags: ["noise cancelling","wireless","premium"] },
  { id: 2, name: "JBL Flip 6 Speaker", category: "Electronics", sub: "Audio", price: 18500, originalPrice: 22000, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80", description: "IP67 waterproof portable speaker, 12-hour playtime, bold JBL Original Pro Sound.", rating: 4.7, reviews: 1234, badge: "SALE", stock: 30, brand: "JBL", tags: ["portable","waterproof","bluetooth"] },
  { id: 3, name: "Apple AirPods Pro (2nd Gen)", category: "Electronics", sub: "Audio", price: 79900, originalPrice: null, image: "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=600&q=80", description: "Active noise cancellation, Adaptive Transparency, Personalized Spatial Audio, H2 chip.", rating: 4.8, reviews: 5621, badge: "NEW", stock: 20, brand: "Apple", tags: ["earbuds","anc","apple"] },

  // ELECTRONICS — Wearables
  { id: 4, name: "Samsung Galaxy Watch 6", category: "Electronics", sub: "Wearables", price: 42000, originalPrice: 50000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80", description: "Advanced health monitoring, sleep tracking, sapphire crystal display, 40hr battery.", rating: 4.6, reviews: 987, badge: "SALE", stock: 25, brand: "Samsung", tags: ["smartwatch","health","android"] },
  { id: 5, name: "Fitbit Charge 6", category: "Electronics", sub: "Wearables", price: 29900, originalPrice: null, image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80", description: "Built-in GPS, heart rate monitoring, ECG app, stress management, 7-day battery.", rating: 4.4, reviews: 654, badge: null, stock: 18, brand: "Fitbit", tags: ["fitness","tracker","health"] },

  // ELECTRONICS — Computing
  { id: 6, name: "Logitech MX Master 3S Mouse", category: "Electronics", sub: "Computing", price: 16500, originalPrice: 19000, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80", description: "8K DPI sensor, silent clicks, ergonomic design, works on any surface including glass.", rating: 4.8, reviews: 3201, badge: "HOT", stock: 40, brand: "Logitech", tags: ["mouse","productivity","wireless"] },
  { id: 7, name: "Mechanical Keyboard TKL RGB", category: "Electronics", sub: "Computing", price: 12900, originalPrice: 15000, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80", description: "Tenkeyless layout, hot-swappable switches, per-key RGB, Bluetooth 5.0 + USB-C wired.", rating: 4.7, reviews: 892, badge: "NEW", stock: 14, brand: "Keychron", tags: ["keyboard","rgb","gaming"] },
  { id: 8, name: "27\" 4K IPS Monitor", category: "Electronics", sub: "Computing", price: 89000, originalPrice: 110000, image: "https://images.unsplash.com/photo-1527443224154-c4a573d5f5e6?w=600&q=80", description: "3840×2160 resolution, 144Hz, 1ms GTG, HDR600, 99% DCI-P3 color gamut.", rating: 4.9, reviews: 421, badge: "SALE", stock: 8, brand: "LG", tags: ["monitor","4k","gaming"] },

  // ELECTRONICS — Gaming
  { id: 9, name: "PS5 DualSense Controller", category: "Electronics", sub: "Gaming", price: 16900, originalPrice: null, image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&q=80", description: "Haptic feedback, adaptive triggers, built-in mic, 12-hour battery, USB-C charging.", rating: 4.8, reviews: 7823, badge: "HOT", stock: 22, brand: "Sony", tags: ["ps5","controller","gaming"] },
  { id: 10, name: "Gaming Headset 7.1 Surround", category: "Electronics", sub: "Gaming", price: 9900, originalPrice: 13000, image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600&q=80", description: "7.1 virtual surround sound, detachable noise-cancelling mic, RGB earcups.", rating: 4.5, reviews: 563, badge: "SALE", stock: 16, brand: "HyperX", tags: ["gaming","headset","rgb"] },

  // FASHION — Men
  { id: 11, name: "Premium Oxford Shirt", category: "Fashion", sub: "Men's Wear", price: 3500, originalPrice: 5000, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80", description: "100% Egyptian cotton, slim fit, wrinkle-resistant, perfect for office or casual.", rating: 4.5, reviews: 234, badge: "SALE", stock: 45, brand: "NexWear", tags: ["shirt","formal","men"] },
  { id: 12, name: "Slim Fit Chinos", category: "Fashion", sub: "Men's Wear", price: 4200, originalPrice: null, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80", description: "Stretch twill fabric, 5-pocket design, available in 6 colors, machine washable.", rating: 4.3, reviews: 187, badge: null, stock: 35, brand: "NexWear", tags: ["chinos","casual","men"] },

  // FASHION — Women
  { id: 13, name: "Floral Summer Dress", category: "Fashion", sub: "Women's Wear", price: 4800, originalPrice: 6500, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80", description: "Lightweight viscose fabric, midi length, adjustable straps, perfect for summer.", rating: 4.7, reviews: 456, badge: "SALE", stock: 28, brand: "NexWear", tags: ["dress","summer","women"] },
  { id: 14, name: "Linen Blazer", category: "Fashion", sub: "Women's Wear", price: 7500, originalPrice: null, image: "https://images.unsplash.com/photo-1594938298603-a3d9a92e2683?w=600&q=80", description: "Pure linen blazer, structured shoulders, breathable, office to evening transitions.", rating: 4.6, reviews: 198, badge: "NEW", stock: 20, brand: "NexWear", tags: ["blazer","formal","women"] },

  // FASHION — Sportswear
  { id: 15, name: "Compression Running Tights", category: "Fashion", sub: "Sportswear", price: 3200, originalPrice: 4000, image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80", description: "4-way stretch, moisture-wicking, flatlock seams, hidden waistband pocket.", rating: 4.5, reviews: 312, badge: "SALE", stock: 50, brand: "NexSport", tags: ["running","compression","sport"] },

  // FOOTWEAR
  { id: 16, name: "Air Cushion Sneakers", category: "Footwear", sub: "Sneakers", price: 11900, originalPrice: 15000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80", description: "Visible air cushion, knit upper, responsive foam midsole, available in 8 colorways.", rating: 4.8, reviews: 1823, badge: "HOT", stock: 30, brand: "NexRun", tags: ["sneakers","casual","comfort"] },
  { id: 17, name: "Chelsea Leather Boots", category: "Footwear", sub: "Boots", price: 18500, originalPrice: null, image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80", description: "Full-grain leather upper, elastic side panels, leather sole, Goodyear welt construction.", rating: 4.7, reviews: 445, badge: "NEW", stock: 12, brand: "NexLeather", tags: ["boots","leather","formal"] },
  { id: 18, name: "Trail Running Shoes", category: "Footwear", sub: "Sports", price: 8900, originalPrice: 11000, image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80", description: "Aggressive multi-directional lugs, rock plate protection, breathable mesh upper.", rating: 4.6, reviews: 678, badge: "SALE", stock: 22, brand: "NexRun", tags: ["trail","running","outdoor"] },
  { id: 19, name: "Slip-On Canvas Shoes", category: "Footwear", sub: "Sneakers", price: 3500, originalPrice: null, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&q=80", description: "Classic canvas upper, vulcanized sole, metal eyelets, unisex sizing.", rating: 4.3, reviews: 892, badge: null, stock: 60, brand: "NexCasual", tags: ["canvas","casual","unisex"] },

  // BAGS
  { id: 20, name: "Leather Laptop Backpack", category: "Bags", sub: "Backpacks", price: 15900, originalPrice: 20000, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80", description: "Full-grain leather, padded 15.6\" laptop compartment, anti-theft back pocket, 28L capacity.", rating: 4.8, reviews: 567, badge: "BEST SELLER", stock: 10, brand: "NexLeather", tags: ["leather","laptop","backpack"] },
  { id: 21, name: "Canvas Tote Bag", category: "Bags", sub: "Handbags", price: 2200, originalPrice: null, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80", description: "Heavy-duty 12oz canvas, internal zip pocket, reinforced handles, machine washable.", rating: 4.4, reviews: 1234, badge: null, stock: 80, brand: "NexBags", tags: ["tote","canvas","eco"] },
  { id: 22, name: "Travel Duffel 60L", category: "Bags", sub: "Travel Bags", price: 8900, originalPrice: 12000, image: "https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?w=600&q=80", description: "60L capacity, detachable shoulder strap, shoe compartment, water-resistant base.", rating: 4.6, reviews: 345, badge: "SALE", stock: 18, brand: "NexTravel", tags: ["duffel","travel","gym"] },

  // HOME & LIVING
  { id: 23, name: "Pour-Over Coffee Set", category: "Home & Living", sub: "Kitchen", price: 6500, originalPrice: null, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80", description: "Borosilicate glass dripper + carafe, 600ml, includes bamboo stand and filters.", rating: 4.9, reviews: 988, badge: "TOP RATED", stock: 25, brand: "NexHome", tags: ["coffee","kitchen","pour-over"] },
  { id: 24, name: "LED Desk Lamp Wireless", category: "Home & Living", sub: "Lighting", price: 4800, originalPrice: 6000, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80", description: "5 color modes, 10 brightness levels, 10W wireless charging base, touch controls.", rating: 4.7, reviews: 445, badge: "SALE", stock: 20, brand: "NexLight", tags: ["lamp","wireless charging","desk"] },
  { id: 25, name: "Scented Candle Gift Set", category: "Home & Living", sub: "Decor", price: 3800, originalPrice: null, image: "https://images.unsplash.com/photo-1603905630-1cd9a01e4e72?w=600&q=80", description: "Set of 4 soy wax candles — lavender, vanilla, cedar & jasmine. 45hr burn time each.", rating: 4.6, reviews: 678, badge: null, stock: 35, brand: "NexScent", tags: ["candles","gift","aromatherapy"] },
  { id: 26, name: "Ceramic Plant Pots Set", category: "Home & Living", sub: "Decor", price: 2900, originalPrice: 3800, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80", description: "Set of 3 matte ceramic pots with bamboo trays, drainage holes, minimalist design.", rating: 4.5, reviews: 234, badge: "SALE", stock: 40, brand: "NexHome", tags: ["plants","ceramic","decor"] },
  { id: 27, name: "Egyptian Cotton Bedsheet Set", category: "Home & Living", sub: "Bedding", price: 9800, originalPrice: 14000, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&q=80", description: "1000 thread count, 100% Egyptian cotton, includes flat sheet, fitted sheet, 2 pillowcases.", rating: 4.8, reviews: 567, badge: "SALE", stock: 15, brand: "NexBed", tags: ["bedsheet","cotton","luxury"] },
  { id: 28, name: "Air Fryer 5.5L Digital", category: "Home & Living", sub: "Kitchen", price: 18900, originalPrice: 24000, image: "https://images.unsplash.com/photo-1648146775947-a03d37a46f8c?w=600&q=80", description: "5.5L capacity, 1800W, 8 presets, digital touchscreen, dishwasher-safe basket.", rating: 4.7, reviews: 1892, badge: "BEST SELLER", stock: 12, brand: "NexKitchen", tags: ["air fryer","kitchen","cooking"] },

  // SPORTS & FITNESS
  { id: 29, name: "Premium Yoga Mat 6mm", category: "Sports & Fitness", sub: "Yoga", price: 4500, originalPrice: 6000, image: "https://images.unsplash.com/photo-1601925228080-955a3b9e3c7f?w=600&q=80", description: "Natural rubber, 6mm thick, alignment lines, carrying strap included, non-slip grip.", rating: 4.7, reviews: 1234, badge: "SALE", stock: 45, brand: "NexFit", tags: ["yoga","mat","exercise"] },
  { id: 30, name: "Adjustable Dumbbell Set", category: "Sports & Fitness", sub: "Gym Equipment", price: 34500, originalPrice: 42000, image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80", description: "5-52.5 lbs per dumbbell, 15 weight settings, space-saving design, 5-second adjustment.", rating: 4.9, reviews: 892, badge: "HOT", stock: 8, brand: "NexFit", tags: ["dumbbells","gym","weights"] },
  { id: 31, name: "Resistance Bands Set (11pcs)", category: "Sports & Fitness", sub: "Gym Equipment", price: 2800, originalPrice: null, image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80", description: "5 loop bands + 5 tube bands + handles, door anchor, ankle straps, 10-150 lbs resistance.", rating: 4.6, reviews: 2341, badge: null, stock: 60, brand: "NexFit", tags: ["resistance","bands","workout"] },
  { id: 32, name: "Mountain Bike Helmet", category: "Sports & Fitness", sub: "Cycling", price: 7900, originalPrice: 10000, image: "https://images.unsplash.com/photo-1557803175-b31d65a40f13?w=600&q=80", description: "MIPS technology, 22 vents, adjustable dial fit, detachable visor, CE EN1078 certified.", rating: 4.7, reviews: 456, badge: "SALE", stock: 20, brand: "NexCycle", tags: ["helmet","cycling","safety"] },

  // BEAUTY & HEALTH
  { id: 33, name: "Vitamin C Serum 20%", category: "Beauty & Health", sub: "Skincare", price: 3200, originalPrice: null, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80", description: "Stabilized 20% L-Ascorbic acid, hyaluronic acid, vitamin E, brightening & anti-aging.", rating: 4.8, reviews: 3456, badge: "TOP RATED", stock: 100, brand: "NexGlow", tags: ["vitamin c","serum","skincare"] },
  { id: 34, name: "Electric Face Cleanser", category: "Beauty & Health", sub: "Skincare", price: 5800, originalPrice: 7500, image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80", description: "Sonic vibration technology, 3 cleaning modes, waterproof, 300 uses per charge.", rating: 4.6, reviews: 789, badge: "SALE", stock: 30, brand: "NexBeauty", tags: ["cleanser","electric","skincare"] },
  { id: 35, name: "Wooden Hair Brush Set", category: "Beauty & Health", sub: "Haircare", price: 1900, originalPrice: null, image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600&q=80", description: "Boar bristle paddle brush + detangling brush, anti-static, suitable for all hair types.", rating: 4.5, reviews: 567, badge: null, stock: 55, brand: "NexBeauty", tags: ["hairbrush","boar bristle","hair"] },
  { id: 36, name: "Perfume — Midnight Oud", category: "Beauty & Health", sub: "Fragrances", price: 12500, originalPrice: 15000, image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80", description: "Oriental woody fragrance, top notes of bergamot, heart of rose & oud, base of musk.", rating: 4.7, reviews: 234, badge: "SALE", stock: 20, brand: "NexScent", tags: ["perfume","oud","fragrance"] },

  // FOOD & BEVERAGES
  { id: 37, name: "Specialty Coffee Beans 500g", category: "Food & Beverages", sub: "Coffee & Tea", price: 3800, originalPrice: null, image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&q=80", description: "Single origin Ethiopian Yirgacheffe, light roast, notes of blueberry, jasmine & citrus.", rating: 4.9, reviews: 1234, badge: "TOP RATED", stock: 80, brand: "NexBrew", tags: ["coffee","specialty","beans"] },
  { id: 38, name: "Matcha Premium Grade 100g", category: "Food & Beverages", sub: "Coffee & Tea", price: 2900, originalPrice: 3500, image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80", description: "Ceremonial grade Japanese matcha, stone-ground, rich umami flavor, vibrant green.", rating: 4.8, reviews: 892, badge: "SALE", stock: 60, brand: "NexBrew", tags: ["matcha","tea","japanese"] },
  { id: 39, name: "Whey Protein Isolate 1kg", category: "Food & Beverages", sub: "Supplements", price: 8900, originalPrice: 11000, image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&q=80", description: "27g protein per serving, 0g sugar, instantized, available in chocolate & vanilla.", rating: 4.7, reviews: 2341, badge: "SALE", stock: 40, brand: "NexProtein", tags: ["protein","whey","supplement"] },

  // ACCESSORIES
  { id: 40, name: "Polarized Aviator Sunglasses", category: "Accessories", sub: "Eyewear", price: 4500, originalPrice: 6000, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80", description: "100% UV400 polarized lenses, titanium frame, spring hinges, includes hard case.", rating: 4.6, reviews: 678, badge: "SALE", stock: 35, brand: "NexEye", tags: ["sunglasses","polarized","aviator"] },
  { id: 41, name: "Minimalist Leather Wallet", category: "Accessories", sub: "Belts & Wallets", price: 3200, originalPrice: null, image: "https://images.unsplash.com/photo-1627123424574-724758594785?w=600&q=80", description: "Full-grain leather, RFID blocking, 6 card slots, slim profile (6mm), gift box included.", rating: 4.8, reviews: 1234, badge: "HOT", stock: 50, brand: "NexLeather", tags: ["wallet","leather","rfid"] },
  { id: 42, name: "Steel Insulated Bottle 1L", category: "Accessories", sub: "Belts & Wallets", price: 2800, originalPrice: 3500, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80", description: "Triple-wall vacuum insulated, 24hr cold / 12hr hot, leakproof, BPA-free, dishwasher safe.", rating: 4.7, reviews: 3421, badge: "SALE", stock: 70, brand: "NexDrink", tags: ["bottle","insulated","water"] },

  // BOOKS & STATIONERY
  { id: 43, name: "Premium Fountain Pen Set", category: "Books & Stationery", sub: "Stationery", price: 5500, originalPrice: null, image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&q=80", description: "Brass nib, 3 ink cartridges + converter, brushed metal finish, presented in gift box.", rating: 4.8, reviews: 345, badge: "NEW", stock: 25, brand: "NexWrite", tags: ["pen","fountain","stationery"] },
  { id: 44, name: "Leather Journal A5", category: "Books & Stationery", sub: "Stationery", price: 2400, originalPrice: null, image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80", description: "Genuine leather cover, 200 cream-colored acid-free pages, lay-flat binding, bookmark.", rating: 4.7, reviews: 892, badge: null, stock: 45, brand: "NexWrite", tags: ["journal","leather","writing"] },

  // TOYS & KIDS
  { id: 45, name: "STEM Robot Building Kit", category: "Toys & Kids", sub: "Educational", price: 7900, originalPrice: 10000, image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600&q=80", description: "300+ pieces, builds 5+ models, app-controlled, teaches coding basics, ages 8+.", rating: 4.9, reviews: 456, badge: "BEST SELLER", stock: 20, brand: "NexKids", tags: ["stem","robot","educational"] },
  { id: 46, name: "Wooden Chess Set Deluxe", category: "Toys & Kids", sub: "Board Games", price: 4800, originalPrice: null, image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=600&q=80", description: "Hand-carved sheesham wood pieces, folding board with storage compartment, all ages.", rating: 4.8, reviews: 234, badge: null, stock: 15, brand: "NexGames", tags: ["chess","wood","board game"] },

  // AUTOMOTIVE
  { id: 47, name: "Wireless Car Charger Mount", category: "Automotive", sub: "Car Accessories", price: 3800, originalPrice: 5000, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", description: "15W fast wireless charging, auto-clamp, 360° rotation, fits all Qi-compatible phones.", rating: 4.6, reviews: 1234, badge: "SALE", stock: 35, brand: "NexDrive", tags: ["car","wireless charging","mount"] },
  { id: 48, name: "Dashcam 4K Sony Sensor", category: "Automotive", sub: "Car Accessories", price: 15900, originalPrice: 20000, image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&q=80", description: "4K 60fps, Sony STARVIS 2 sensor, 3\" touchscreen, GPS, WiFi, 24hr parking mode.", rating: 4.8, reviews: 678, badge: "SALE", stock: 12, brand: "NexCam", tags: ["dashcam","4k","car safety"] }
];
