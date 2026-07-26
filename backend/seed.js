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

const brands = [
  { id: 1, name: 'Nike', brandImg: 'nike.png' },
  { id: 2, name: 'Adidas', brandImg: 'adidas.png' },
  { id: 3, name: 'Levis', brandImg: 'levis.png' },
  { id: 4, name: 'Tommy', brandImg: 'tommy.png' },
  { id: 5, name: 'Calvin', brandImg: 'calvin.png' },
  { id: 6, name: 'Diesel', brandImg: 'diesel.png' },
  { id: 7, name: 'HM', brandImg: 'hm.png' },
  { id: 8, name: 'Lacoste', brandImg: 'lacoste.png' },
  { id: 9, name: 'Ralph', brandImg: 'ralph.png' },
  { id: 10, name: 'Victoria', brandImg: 'victoria.png' },
];

const refImages = (start) =>
  [0, 1, 2].map((i) => ({ refImg: `b${start + i}.png` }));

const makeProduct = ({
  id, title, description, category, brand, price, discount, rating,
  bannerImg, refStart, features, country,
}) => ({
  id,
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
    country,
  },
  productBannerImg: bannerImg,
  referenceImg: { ref: refImages(refStart) },
});

const products = [
  makeProduct({
    id: 1, title: 'Wireless Bluetooth Headphones', category: 'Electronics', brand: 'Nike',
    description: 'Immersive over-ear wireless headphones with active noise cancellation and 30 hour battery life.',
    price: 2499, discount: 20, rating: 4.5, bannerImg: 'a1.png', refStart: 1,
    features: ['Active Noise Cancellation', '30 hour battery life', 'Bluetooth 5.2', 'Foldable design'],
    country: 'India',
  }),
  makeProduct({
    id: 2, title: '4K Ultra HD Smart LED TV 43-inch', category: 'Electronics', brand: 'Diesel',
    description: 'Crystal clear 4K display with built-in streaming apps and voice remote control.',
    price: 27999, discount: 18, rating: 4.3, bannerImg: 'a2.png', refStart: 4,
    features: ['4K Ultra HD Resolution', 'Built-in streaming apps', 'Voice remote', '3 HDMI ports'],
    country: 'India',
  }),
  makeProduct({
    id: 3, title: 'Portable Bluetooth Speaker', category: 'Electronics', brand: 'HM',
    description: 'Compact waterproof speaker with deep bass and 12 hour playtime, perfect for outdoor use.',
    price: 1799, discount: 25, rating: 4.4, bannerImg: 'a3.png', refStart: 7,
    features: ['IPX7 Waterproof', '12 hour playtime', 'Deep bass', 'Built-in mic'],
    country: 'China',
  }),
  makeProduct({
    id: 4, title: 'Flagship Smartphone X12 Pro', category: 'Mobiles', brand: 'Lacoste',
    description: 'Flagship smartphone with a 108MP camera, 5000mAh battery, and a 120Hz AMOLED display.',
    price: 34999, discount: 12, rating: 4.6, bannerImg: 'a4.png', refStart: 10,
    features: ['108MP triple camera', '5000mAh battery', '120Hz AMOLED display', '256GB storage'],
    country: 'South Korea',
  }),
  makeProduct({
    id: 5, title: 'Budget Smartphone A5 Lite', category: 'Mobiles', brand: 'Ralph',
    description: 'Reliable everyday smartphone with a big battery and a smooth display, great value for money.',
    price: 11999, discount: 15, rating: 4.1, bannerImg: 'a5.png', refStart: 13,
    features: ['6.5-inch HD+ display', '5000mAh battery', '48MP camera', '128GB storage'],
    country: 'India',
  }),
  makeProduct({
    id: 6, title: 'Gaming Smartphone Z Turbo', category: 'Mobiles', brand: 'Victoria',
    description: 'Built for gaming with a liquid cooling system, high refresh rate display, and RGB lighting.',
    price: 42999, discount: 10, rating: 4.7, bannerImg: 'a6.png', refStart: 1,
    features: ['144Hz display', 'Liquid cooling system', 'RGB lighting', '512GB storage'],
    country: 'South Korea',
  }),
  makeProduct({
    id: 7, title: "Men's Running Sports Shoes", category: 'Fashion', brand: 'Nike',
    description: 'Lightweight running shoes with breathable mesh upper and responsive cushioning.',
    price: 3499, discount: 30, rating: 4.5, bannerImg: 'a7.png', refStart: 4,
    features: ['Breathable mesh upper', 'Responsive cushioning', 'Durable rubber outsole'],
    country: 'Vietnam',
  }),
  makeProduct({
    id: 8, title: "Women's Denim Jacket", category: 'Fashion', brand: 'Levis',
    description: 'Classic fit denim jacket made from premium cotton, a timeless wardrobe staple.',
    price: 2999, discount: 22, rating: 4.4, bannerImg: 'a8.png', refStart: 7,
    features: ['100% premium cotton', 'Classic fit', 'Button-front closure'],
    country: 'India',
  }),
  makeProduct({
    id: 9, title: 'Track Suit Set', category: 'Fashion', brand: 'Adidas',
    description: 'Comfortable stretch-fit track suit set, ideal for workouts and casual wear.',
    price: 1999, discount: 18, rating: 4.2, bannerImg: 'a9.png', refStart: 10,
    features: ['Stretch-fit fabric', 'Moisture wicking', 'Elastic waistband'],
    country: 'India',
  }),
  makeProduct({
    id: 10, title: 'Double Door Refrigerator 250L', category: 'Appliances', brand: 'Tommy',
    description: 'Energy efficient double door refrigerator with frost-free technology and spacious storage.',
    price: 24999, discount: 14, rating: 4.3, bannerImg: 'a10.png', refStart: 13,
    features: ['Frost-free technology', '5-star energy rating', 'Toughened glass shelves'],
    country: 'India',
  }),
  makeProduct({
    id: 11, title: 'Automatic Front Load Washing Machine', category: 'Appliances', brand: 'Calvin',
    description: 'Fully automatic front load washing machine with multiple wash programs and quiet operation.',
    price: 28999, discount: 16, rating: 4.5, bannerImg: 'a11.png', refStart: 1,
    features: ['7kg capacity', 'Multiple wash programs', 'Quiet inverter motor'],
    country: 'India',
  }),
  makeProduct({
    id: 12, title: 'Analog-Digital Smart Watch', category: 'Watches', brand: 'Adidas',
    description: 'Stylish smart watch with heart rate monitoring, sleep tracking, and 7 day battery life.',
    price: 3999, discount: 25, rating: 4.6, bannerImg: 'a12.png', refStart: 4,
    features: ['Heart rate monitor', 'Sleep tracking', '7 day battery life', 'Water resistant'],
    country: 'India',
  }),
  makeProduct({
    id: 13, title: 'Organic Grocery Combo Pack', category: 'Grocery', brand: 'HM',
    description: 'Everyday essentials combo pack of organic rice, pulses, and cooking oil.',
    price: 899, discount: 10, rating: 4.0, bannerImg: 'act1.png', refStart: 7,
    features: ['100% organic', 'No preservatives', 'Family pack'],
    country: 'India',
  }),
  makeProduct({
    id: 14, title: 'Leather Laptop Backpack', category: 'Bags', brand: 'Diesel',
    description: 'Premium leather laptop backpack with padded compartments and USB charging port.',
    price: 2199, discount: 20, rating: 4.4, bannerImg: 'act2.png', refStart: 10,
    features: ['Fits up to 15.6" laptop', 'USB charging port', 'Water resistant fabric'],
    country: 'India',
  }),
];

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
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
