require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/product-model');
const Category = require('./models/category-model');
const Brand = require('./models/brands-model');

const categories = [
  { id: 1, name: 'Electronics', img: 'electronics.svg' },
  { id: 2, name: 'Mobiles', img: 'mobiles.svg' },
  { id: 3, name: 'Fashion', img: 'dress.svg' },
  { id: 4, name: 'Appliances', img: 'appliances.svg' },
  { id: 5, name: 'Watches', img: 'watches.svg' },
  { id: 6, name: 'Grocery', img: 'grocery.svg' },
  { id: 7, name: 'Bags', img: 'bags.svg' },
];

const brandNames = [
  'Nike', 'Adidas', 'Levis', 'Tommy', 'Calvin',
  'Diesel', 'HM', 'Lacoste', 'Ralph', 'Victoria',
];
const brandImages = {
  Nike: 'nike.png', Adidas: 'adidas.png', Levis: 'levis.png', Tommy: 'tommy.png',
  Calvin: 'calvin.png', Diesel: 'diesel.png', HM: 'hm.png', Lacoste: 'lacoste.png',
  Ralph: 'ralph.png', Victoria: 'victoria.png',
};
const brands = brandNames.map((name, i) => ({ id: i + 1, name, brandImg: brandImages[name] }));

// Each product's banner image genuinely matches its category (real product
// photos for Appliances/Bags/some Electronics+Fashion; purpose-made flat
// icons for Mobiles/Watches/Grocery and the rest of Electronics/Fashion,
// since no real stock photos exist for those in this repo).
const catalog = {
  Appliances: [
    ['Front Load Automatic Washing Machine 7kg', 'a1.png', 'Fully automatic front load washing machine with multiple wash programs and quiet inverter motor.', ['7kg capacity', 'Multiple wash programs', 'Quiet inverter motor', '5-star energy rating'], 28999, 16, 4.5],
    ['Single Door Refrigerator 190L', 'a2.png', 'Compact single door refrigerator with direct cool technology, ideal for small families.', ['190L capacity', 'Direct cool technology', 'Toughened glass shelves', 'Stabilizer free operation'], 14999, 12, 4.2],
    ['Side-by-Side Smart Refrigerator 550L', 'a3.png', 'Spacious side-by-side refrigerator with smart cooling, water dispenser, and frost-free technology.', ['550L capacity', 'Frost-free technology', 'Water dispenser', 'Smart inverter compressor'], 64999, 18, 4.6],
    ['High Speed Pedestal Fan 400mm', 'a4.png', 'Powerful pedestal fan with adjustable height and 3-speed control for maximum air delivery.', ['400mm sweep', '3-speed control', 'Adjustable height', 'Rust-proof blades'], 2199, 20, 4.1],
    ['3-Jar Mixer Grinder 750W', 'a5.png', 'High torque 750W motor with 3 stainless steel jars for grinding, blending, and chutney making.', ['750W motor', '3 stainless steel jars', 'Overload protection', '2-year warranty'], 2999, 22, 4.3],
    ['Steam Dry Iron with Auto Shut-off', 'a6.png', 'Lightweight steam iron with non-stick soleplate and automatic shut-off for safety.', ['Non-stick soleplate', 'Steam & dry modes', 'Auto shut-off', 'Anti-drip system'], 1299, 25, 4.0],
    ['Convection Microwave Oven 25L', 'a7.png', 'Multi-function convection microwave with grill, bake, and reheat presets.', ['25L capacity', 'Convection + grill', '10 auto-cook menus', 'Child safety lock'], 9999, 15, 4.4],
    ['2-Slice Stainless Steel Pop-up Toaster', 'a8.png', 'Stainless steel pop-up toaster with 7 browning levels and removable crumb tray.', ['7 browning levels', 'Removable crumb tray', 'Wide slots', 'Auto pop-up'], 1499, 18, 4.2],
    ['Window Air Conditioner 1.5 Ton', 'a9.png', 'Reliable window AC with fast cooling and copper condenser for durability.', ['1.5 Ton capacity', 'Copper condenser', 'Fast cooling mode', '3-star energy rating'], 26999, 14, 4.3],
    ['Bagless Cyclonic Vacuum Cleaner', 'a10.png', 'Powerful bagless vacuum cleaner with cyclonic suction and HEPA filtration.', ['Bagless cyclonic suction', 'HEPA filtration', 'Lightweight design', '1200W motor'], 4499, 20, 4.1],
  ],
  Electronics: [
    ['43-inch 4K Ultra HD Smart LED TV', 'a11.png', 'Crystal clear 4K display with built-in streaming apps and voice remote control.', ['4K Ultra HD Resolution', 'Built-in streaming apps', 'Voice remote', '3 HDMI ports'], 27999, 18, 4.3],
    ['5.1 Channel Home Theatre Sound System', 'a12.png', 'Immersive 5.1 channel home theatre system with deep bass and wireless subwoofer.', ['5.1 channel surround', 'Wireless subwoofer', 'Bluetooth connectivity', 'Remote control'], 12999, 20, 4.4],
    ['15.6-inch Full HD Laptop 16GB RAM', 'electronics-laptop.svg', 'Slim and powerful laptop with a Full HD display, 16GB RAM, and 512GB SSD storage.', ['15.6-inch Full HD display', '16GB RAM / 512GB SSD', 'Backlit keyboard', '10-hour battery life'], 54999, 12, 4.5],
    ['10.4-inch Android Tablet 128GB', 'electronics-tablet.svg', 'Lightweight Android tablet with a vivid display, ideal for work and entertainment.', ['10.4-inch display', '128GB storage', 'Quad speakers', 'All-day battery'], 18999, 15, 4.2],
    ['24MP Mirrorless Digital Camera', 'electronics-camera.svg', 'Compact mirrorless camera with a 24MP sensor and 4K video recording.', ['24MP sensor', '4K video recording', 'Interchangeable lens mount', 'In-body stabilization'], 62999, 10, 4.6],
    ['Next-Gen Gaming Console 1TB', 'electronics-game-console.svg', 'High performance gaming console with 1TB storage and ultra-fast load times.', ['1TB SSD storage', '4K gaming support', 'Wireless controller included', 'Backward compatible'], 44999, 8, 4.7],
    ['4K Camera Drone with GPS Return', 'electronics-drone.svg', 'Foldable camera drone with 4K stabilized video and automatic return-to-home.', ['4K stabilized camera', 'GPS return-to-home', '30 min flight time', 'Foldable design'], 34999, 16, 4.4],
    ['All-in-One WiFi Printer Scanner', 'electronics-printer.svg', 'Compact all-in-one printer with wireless printing, scanning, and copying.', ['Wireless printing', 'Print + scan + copy', 'Auto document feeder', 'Mobile app support'], 8999, 14, 4.1],
    ['AX3000 Dual Band WiFi 6 Router', 'electronics-router.svg', 'Next-gen WiFi 6 router with dual-band speeds up to 3000 Mbps for lag-free streaming.', ['WiFi 6 (802.11ax)', 'Dual-band up to 3000Mbps', '4 gigabit LAN ports', 'Parental controls'], 6999, 22, 4.3],
    ['20000mAh Fast Charging Power Bank', 'electronics-power-bank.svg', 'High capacity power bank with fast charging support for phones, tablets, and laptops.', ['20000mAh capacity', '22.5W fast charging', 'Dual USB output', 'LED charge indicator'], 1999, 25, 4.2],
  ],
  Mobiles: [
    ['Nova X1 Smartphone 128GB Graphite', 'phone-graphite.svg', 'Reliable everyday smartphone with a smooth display and all-day battery life.', ['6.5-inch HD+ display', '128GB storage', '5000mAh battery', '48MP camera'], 13999, 15, 4.1],
    ['Nova X1 Smartphone 128GB Midnight Blue', 'phone-midnight-blue.svg', 'Reliable everyday smartphone with a smooth display and all-day battery life.', ['6.5-inch HD+ display', '128GB storage', '5000mAh battery', '48MP camera'], 13999, 15, 4.1],
    ['Aria S5 Smartphone 256GB Rose Gold', 'phone-rose-gold.svg', 'Elegant smartphone with a high-resolution AMOLED display and fast charging.', ['6.7-inch AMOLED display', '256GB storage', '65W fast charging', '108MP triple camera'], 29999, 12, 4.5],
    ['Aria S5 Smartphone 256GB Pearl White', 'phone-pearl-white.svg', 'Elegant smartphone with a high-resolution AMOLED display and fast charging.', ['6.7-inch AMOLED display', '256GB storage', '65W fast charging', '108MP triple camera'], 29999, 12, 4.5],
    ['Pulse Z3 Smartphone 64GB Forest Green', 'phone-forest-green.svg', 'Budget-friendly smartphone with dependable performance for everyday use.', ['6.1-inch HD display', '64GB storage', '4000mAh battery', '13MP camera'], 8999, 18, 3.9],
    ['Pulse Z3 Smartphone 64GB Crimson Red', 'phone-crimson-red.svg', 'Budget-friendly smartphone with dependable performance for everyday use.', ['6.1-inch HD display', '64GB storage', '4000mAh battery', '13MP camera'], 8999, 18, 3.9],
    ['Orbit A2 Smartphone 128GB Sunset Orange', 'phone-sunset-orange.svg', 'Stylish mid-range smartphone with a large display and solid camera performance.', ['6.6-inch FHD+ display', '128GB storage', '5000mAh battery', '64MP quad camera'], 16999, 20, 4.2],
    ['Orbit A2 Smartphone 128GB Lavender', 'phone-lavender.svg', 'Stylish mid-range smartphone with a large display and solid camera performance.', ['6.6-inch FHD+ display', '128GB storage', '5000mAh battery', '64MP quad camera'], 16999, 20, 4.2],
    ['Vertex Pro Smartphone 256GB Slate Gray', 'phone-slate-gray.svg', 'Flagship-grade smartphone built for gaming and multitasking with a high refresh display.', ['6.8-inch 120Hz display', '256GB storage', '5000mAh battery', 'Liquid cooling system'], 42999, 10, 4.7],
    ['Vertex Pro Smartphone 256GB Gold', 'phone-gold.svg', 'Flagship-grade smartphone built for gaming and multitasking with a high refresh display.', ['6.8-inch 120Hz display', '256GB storage', '5000mAh battery', 'Liquid cooling system'], 42999, 10, 4.7],
  ],
  Fashion: [
    ["Women's Wool Poncho with Wide Brim Hat", 'act2.png', 'Boho-chic wool poncho paired with a wide brim hat, perfect for a relaxed statement look.', ['Soft wool blend', 'One size fits most', 'Includes wide brim hat', 'Machine washable'], 3499, 20, 4.3],
    ["Women's Designer Sunglasses & Layered Necklace Set", 'act3.png', 'Trendy round sunglasses paired with a layered necklace set to complete any outfit.', ['UV400 protection lenses', 'Adjustable necklace layers', 'Lightweight frame', 'Gift box included'], 1499, 25, 4.2],
    ["Men's Classic Crew Neck T-Shirt", 'fashion-tshirt.svg', 'Everyday crew neck t-shirt made from breathable 100% cotton fabric.', ['100% cotton', 'Crew neck', 'Regular fit', 'Machine washable'], 799, 30, 4.1],
    ["Women's A-Line Party Dress", 'fashion-dress.svg', 'Flattering A-line dress with a flowy silhouette, perfect for evening occasions.', ['A-line silhouette', 'Soft stretch fabric', 'Knee length', 'Zip closure'], 2499, 22, 4.4],
    ["Men's Classic Denim Jacket", 'fashion-denim-jacket.svg', 'Timeless denim jacket with a comfortable regular fit, a wardrobe essential.', ['100% denim cotton', 'Button-front closure', 'Regular fit', 'Machine washable'], 2999, 18, 4.3],
    ["Men's Running Sports Sneakers", 'fashion-sneakers.svg', 'Lightweight running sneakers with breathable mesh upper and cushioned sole.', ['Breathable mesh upper', 'Cushioned midsole', 'Durable rubber outsole', 'Lace-up closure'], 3499, 30, 4.5],
    ['Round Frame UV-Protected Sunglasses', 'fashion-sunglasses.svg', 'Classic round sunglasses with UV400 protected lenses and a lightweight frame.', ['UV400 protection', 'Round frame', 'Lightweight', 'Includes pouch'], 999, 28, 4.0],
    ['Classic Baseball Cap', 'fashion-cap.svg', 'Adjustable baseball cap made from breathable cotton twill.', ['Cotton twill fabric', 'Adjustable strap', 'Curved brim', 'One size fits most'], 599, 20, 4.1],
    ["Women's Turtleneck Knit Sweater", 'fashion-sweater.svg', 'Cozy turtleneck sweater knitted from soft yarn, ideal for cooler days.', ['Soft knit fabric', 'Turtleneck design', 'Regular fit', 'Hand wash recommended'], 1899, 22, 4.3],
    ["Women's A-Line Midi Skirt", 'fashion-skirt.svg', 'Elegant A-line midi skirt that pairs easily with both casual and formal tops.', ['A-line cut', 'Midi length', 'Elastic waistband', 'Machine washable'], 1599, 24, 4.2],
  ],
  Watches: [
    ['Chrono Classic Analog Watch - Black', 'watch-classic-black.svg', 'Timeless analog watch with a black dial and durable stainless steel band.', ['Stainless steel band', 'Water resistant', 'Analog display', '2-year warranty'], 2999, 25, 4.3],
    ['Chrono Classic Analog Watch - Rose Gold', 'watch-rose-gold.svg', 'Timeless analog watch with a rose gold finish and elegant dial.', ['Rose gold finish', 'Water resistant', 'Analog display', '2-year warranty'], 3199, 25, 4.3],
    ['Aqua Steel Chronograph Watch', 'watch-silver-steel.svg', 'Sporty chronograph watch with a stainless steel band and 100m water resistance.', ['Chronograph function', '100m water resistant', 'Stainless steel band', 'Scratch-resistant glass'], 4499, 18, 4.5],
    ['Sport Pro Digital-Analog Watch - Navy', 'watch-navy-sport.svg', 'Rugged sports watch combining analog and digital displays with a navy dial.', ['Analog-digital hybrid', 'Shock resistant', 'Backlit display', 'Water resistant'], 2199, 22, 4.2],
    ['Heritage Leather Strap Watch - Tan', 'watch-tan-leather.svg', 'Classic dress watch with a genuine leather strap and minimalist tan dial.', ['Genuine leather strap', 'Minimalist dial', 'Quartz movement', 'Water resistant'], 3499, 20, 4.4],
    ['Emerald Dial Dress Watch', 'watch-emerald.svg', 'Elegant dress watch featuring a striking emerald dial and slim case.', ['Slim case design', 'Emerald dial', 'Quartz movement', 'Stainless steel band'], 3799, 18, 4.3],
    ['Crimson Dial Sports Watch', 'watch-crimson.svg', 'Bold sports watch with a crimson dial and rugged silicone-style band.', ['Bold crimson dial', 'Shock resistant', 'Water resistant', 'Adjustable band'], 2599, 24, 4.1],
    ['Luxe Gold Edition Wrist Watch', 'watch-gold-luxe.svg', 'Premium gold-toned wrist watch designed for special occasions.', ['Gold-toned finish', 'Premium quartz movement', 'Scratch-resistant glass', 'Gift box included'], 5999, 15, 4.6],
    ['Urban Graphite Smart Analog Watch', 'watch-graphite.svg', 'Modern graphite watch with a smart minimal design for everyday wear.', ['Graphite finish', 'Minimal dial', 'Water resistant', 'Adjustable strap'], 2799, 20, 4.2],
    ['Minimalist White Dial Wrist Watch', 'watch-white-minimal.svg', 'Clean and minimalist watch with a crisp white dial, pairs with any outfit.', ['Minimalist white dial', 'Slim profile', 'Quartz movement', 'Water resistant'], 2399, 22, 4.3],
  ],
  Grocery: [
    ['Fresh Red Apples - 1kg Pack', 'grocery-apple.svg', 'Farm-fresh, crisp red apples, hand-picked and packed for maximum freshness.', ['1kg pack', 'Farm fresh', 'Rich in fiber', 'No preservatives'], 199, 10, 4.2],
    ['Farm Fresh Bananas - 1 Dozen', 'grocery-banana-bunch.svg', 'Naturally ripened bananas, a dozen per pack, rich in potassium and energy.', ['1 dozen pack', 'Naturally ripened', 'Rich in potassium', 'No preservatives'], 79, 8, 4.1],
    ['Full Cream Milk - 1 Litre Carton', 'grocery-milk-carton.svg', 'Pasteurized full cream milk, packed fresh in a resealable carton.', ['1 litre carton', 'Full cream', 'Pasteurized', 'Resealable cap'], 65, 5, 4.3],
    ['Whole Wheat Bread Loaf - 400g', 'grocery-bread-loaf.svg', 'Soft whole wheat bread loaf, baked fresh daily with no added preservatives.', ['400g loaf', '100% whole wheat', 'No added preservatives', 'Soft texture'], 55, 10, 4.0],
    ['Premium Basmati Rice - 5kg Bag', 'grocery-rice-bag.svg', 'Long-grain premium basmati rice, aged for extra aroma and fluffiness.', ['5kg bag', 'Long grain basmati', 'Aged for aroma', 'Premium quality'], 599, 12, 4.4],
    ['Mixed Vegetables Basket - 2kg', 'grocery-veg-basket.svg', 'A fresh assortment of seasonal vegetables, hand-picked for quality.', ['2kg mixed pack', 'Seasonal vegetables', 'Farm fresh', 'Hand-picked quality'], 249, 10, 4.1],
    ['Farm Fresh Eggs - Tray of 12', 'grocery-egg-carton.svg', 'Protein-rich farm fresh eggs, carefully packed in a tray of 12.', ['Tray of 12', 'Farm fresh', 'Rich in protein', 'Carefully packed'], 89, 5, 4.2],
    ['Crunchy Breakfast Cereal - 500g', 'grocery-cereal-box.svg', 'Crunchy multigrain breakfast cereal, a wholesome start to your day.', ['500g pack', 'Multigrain', 'Good source of fiber', 'No added sugar'], 249, 15, 4.0],
    ['Fresh Orange Juice - 1 Litre Bottle', 'grocery-juice-bottle.svg', '100% fresh squeezed orange juice with no added sugar or preservatives.', ['1 litre bottle', '100% fresh squeezed', 'No added sugar', 'Rich in Vitamin C'], 149, 12, 4.3],
    ['Assorted Spice Jar - 200g', 'grocery-spice-jar.svg', 'A blend of aromatic assorted spices, freshly ground and packed for flavor.', ['200g jar', 'Freshly ground', 'Aromatic blend', 'Airtight jar'], 129, 8, 4.2],
  ],
  Bags: [
    ['Classic Black & Red Travel Backpack', 'b1.png', 'Durable travel backpack with multiple compartments and padded straps for comfort.', ['Multiple compartments', 'Padded shoulder straps', 'Water resistant fabric', 'Fits 15.6" laptop'], 1799, 20, 4.3],
    ['Kids Disney Princess School Backpack', 'b2.png', 'Colorful Disney Princess themed backpack, perfectly sized for young school-goers.', ['Disney licensed print', 'Lightweight design', 'Padded straps', 'Front pocket'], 999, 15, 4.4],
    ['Everyday Teal Laptop Backpack', 'b3.png', 'Sleek teal backpack designed for daily commutes with a dedicated laptop sleeve.', ['Dedicated laptop sleeve', 'Multiple pockets', 'Ergonomic straps', 'Durable fabric'], 1599, 18, 4.2],
    ['Red Student Backpack with Organizer', 'b4.png', 'Spacious red backpack with an organizer compartment for notebooks and stationery.', ['Organizer compartment', 'Spacious main pocket', 'Side mesh pockets', 'Reinforced stitching'], 1299, 20, 4.1],
    ['Kids Lightning McQueen School Bag', 'b5.png', 'Fun racing-themed school bag featuring a bold Lightning McQueen print.', ['Licensed racing print', 'Lightweight for kids', 'Adjustable straps', 'Front zip pocket'], 1099, 15, 4.3],
    ['Kids Teddy Bear Print School Bag', 'b6.png', 'Adorable teddy bear print school bag with multiple compartments for kids.', ['Cute teddy bear print', 'Multiple compartments', 'Padded back', 'Adjustable straps'], 1199, 18, 4.2],
    ['Kids Minnie Mouse Trolley School Bag', 'b7.png', 'Convenient trolley school bag with a fun Minnie Mouse design and retractable handle.', ['Retractable trolley handle', 'Smooth rolling wheels', 'Minnie Mouse print', 'Spacious compartments'], 1899, 16, 4.4],
    ['Red Floral Print Casual Backpack', 'b8.png', 'Charming floral print backpack, great for casual daily use.', ['Floral print design', 'Lightweight fabric', 'Padded straps', 'Side pockets'], 1099, 20, 4.1],
    ['Kids Garfield Print School Backpack', 'b9.png', 'Playful Garfield themed backpack sized perfectly for school essentials.', ['Garfield licensed print', 'Lightweight for kids', 'Padded straps', 'Front pocket'], 999, 15, 4.2],
    ['Vintage Tan Canvas Backpack', 'b10.png', 'Rugged vintage-style canvas backpack with a timeless tan finish.', ['Durable canvas fabric', 'Vintage design', 'Multiple compartments', 'Reinforced straps'], 1999, 18, 4.5],
  ],
};

const refImages = { Appliances: [1,2,3,4,5,6,7,8,9,10].map(n=>`a${n}.png`),
  Electronics: ['a11.png','a12.png','electronics-laptop.svg','electronics-tablet.svg','electronics-camera.svg','electronics-game-console.svg','electronics-drone.svg','electronics-printer.svg','electronics-router.svg','electronics-power-bank.svg'],
  Mobiles: ['phone-graphite.svg','phone-midnight-blue.svg','phone-rose-gold.svg','phone-pearl-white.svg','phone-forest-green.svg','phone-crimson-red.svg','phone-sunset-orange.svg','phone-lavender.svg','phone-slate-gray.svg','phone-gold.svg'],
  Fashion: ['act2.png','act3.png','fashion-tshirt.svg','fashion-dress.svg','fashion-denim-jacket.svg','fashion-sneakers.svg','fashion-sunglasses.svg','fashion-cap.svg','fashion-sweater.svg','fashion-skirt.svg'],
  Watches: ['watch-classic-black.svg','watch-rose-gold.svg','watch-silver-steel.svg','watch-navy-sport.svg','watch-tan-leather.svg','watch-emerald.svg','watch-crimson.svg','watch-gold-luxe.svg','watch-graphite.svg','watch-white-minimal.svg'],
  Grocery: ['grocery-apple.svg','grocery-banana-bunch.svg','grocery-milk-carton.svg','grocery-bread-loaf.svg','grocery-rice-bag.svg','grocery-veg-basket.svg','grocery-egg-carton.svg','grocery-cereal-box.svg','grocery-juice-bottle.svg','grocery-spice-jar.svg'],
  Bags: ['b1.png','b2.png','b3.png','b4.png','b5.png','b6.png','b7.png','b8.png','b9.png','b10.png','b11.png','b12.png'],
};

function pickRefs(category, exclude) {
  const pool = refImages[category].filter((img) => img !== exclude);
  const picked = [];
  for (let i = 0; i < 3; i++) {
    picked.push(pool[(pool.indexOf(exclude) + i + 1) % pool.length] || pool[i % pool.length]);
  }
  return [...new Set(picked)].slice(0, 3).length === 3
    ? [...new Set(picked)].slice(0, 3)
    : pool.slice(0, 3);
}

let idCounter = 1;
const products = [];
Object.entries(catalog).forEach(([category, items]) => {
  items.forEach((item, idx) => {
    const [title, bannerImg, description, features, price, discount, rating] = item;
    const brand = brandNames[(idCounter - 1) % brandNames.length];
    products.push({
      id: idCounter++,
      title,
      description,
      discount,
      offers: [
        { type: '10% instant discount with select bank cards' },
        { type: 'No cost EMI available on this product' },
        { type: 'Free delivery' },
      ],
      category,
      brand,
      rating,
      price,
      prodata: {
        productDesc: description,
        features: features.map((fet) => ({ fet })),
      },
      sellerInfo: {
        manucature: brand,
        packer: `${brand} Packaging Pvt Ltd`,
        country: 'India',
      },
      productBannerImg: bannerImg,
      referenceImg: { ref: pickRefs(category, bannerImg).map((refImg) => ({ refImg })) },
    });
  });
});

async function seed() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/reactify';
  await mongoose.connect(uri);
  console.log('Connected to', uri.replace(/\/\/.*@/, '//<redacted>@'));

  await Promise.all([
    Category.deleteMany({}),
    Brand.deleteMany({}),
    Product.deleteMany({}),
  ]);

  await Category.insertMany(categories);
  await Brand.insertMany(brands);
  await Product.insertMany(products);

  console.log(`Seeded ${categories.length} categories, ${brands.length} brands, ${products.length} products.`);
  const counts = {};
  products.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
  console.log('Per category:', counts);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
