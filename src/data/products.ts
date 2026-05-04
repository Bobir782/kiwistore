export interface Product {
  id: number;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  description: string;
  rating: number;
  reviews: number;
  gradient: string;
  image: string;
  inStock: boolean;
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones Pro",
    category: "Electronics",
    subcategory: "Audio",
    price: 199.99,
    originalPrice: 249.99,
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life",
    rating: 4.8,
    reviews: 342,
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    image: "/images/electronics.jpg",
    inStock: true,
    isNew: true
  },
  {
    id: 2,
    name: "Smart Watch Elite",
    category: "Electronics",
    subcategory: "Wearables",
    price: 349.99,
    description: "Advanced fitness tracking with heart rate monitor and GPS",
    rating: 4.6,
    reviews: 218,
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    image: "/images/accessories.jpg",
    inStock: true
  },
  {
    id: 3,
    name: "Classic Denim Jacket",
    category: "Clothing",
    subcategory: "Outerwear",
    price: 89.99,
    originalPrice: 119.99,
    description: "Timeless denim jacket with modern fit and premium quality",
    rating: 4.5,
    reviews: 156,
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    image: "/images/clothing.jpg",
    inStock: true
  },
  {
    id: 4,
    name: "Running Shoes Ultra",
    category: "Shoes",
    subcategory: "Athletic",
    price: 129.99,
    description: "Lightweight running shoes with responsive cushioning",
    rating: 4.7,
    reviews: 289,
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    image: "/images/shoes.jpg",
    inStock: true,
    isNew: true
  },
  {
    id: 5,
    name: "Leather Crossbody Bag",
    category: "Accessories",
    subcategory: "Bags",
    price: 159.99,
    originalPrice: 199.99,
    description: "Genuine leather crossbody bag with adjustable strap",
    rating: 4.9,
    reviews: 412,
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    image: "/images/bags.jpg",
    inStock: true
  },
  {
    id: 6,
    name: "Minimalist Desk Lamp",
    category: "Home",
    subcategory: "Lighting",
    price: 79.99,
    description: "LED desk lamp with adjustable brightness and color temperature",
    rating: 4.4,
    reviews: 178,
    gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    image: "/images/home.jpg",
    inStock: true
  },
  {
    id: 7,
    name: "Bluetooth Speaker Mini",
    category: "Electronics",
    subcategory: "Audio",
    price: 59.99,
    description: "Portable Bluetooth speaker with 12-hour playtime",
    rating: 4.3,
    reviews: 267,
    gradient: "linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)",
    image: "/images/electronics.jpg",
    inStock: true
  },
  {
    id: 8,
    name: "Cotton Crew Neck Tee",
    category: "Clothing",
    subcategory: "Tops",
    price: 29.99,
    description: "100% organic cotton t-shirt in classic fit",
    rating: 4.6,
    reviews: 534,
    gradient: "linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)",
    image: "/images/clothing.jpg",
    inStock: true
  },
  {
    id: 9,
    name: "Canvas Sneakers",
    category: "Shoes",
    subcategory: "Casual",
    price: 69.99,
    originalPrice: 89.99,
    description: "Classic canvas sneakers with comfortable insole",
    rating: 4.5,
    reviews: 398,
    gradient: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
    image: "/images/shoes.jpg",
    inStock: true
  },
  {
    id: 10,
    name: "Aviator Sunglasses",
    category: "Accessories",
    subcategory: "Eyewear",
    price: 149.99,
    description: "Classic aviator sunglasses with UV protection",
    rating: 4.7,
    reviews: 223,
    gradient: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
    image: "/images/accessories.jpg",
    inStock: true,
    isNew: true
  },
  {
    id: 11,
    name: "Ceramic Plant Pot Set",
    category: "Home",
    subcategory: "Decor",
    price: 44.99,
    description: "Set of 3 minimalist ceramic plant pots",
    rating: 4.8,
    reviews: 167,
    gradient: "linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)",
    image: "/images/home.jpg",
    inStock: true
  },
  {
    id: 12,
    name: "Mechanical Keyboard",
    category: "Electronics",
    subcategory: "Computers",
    price: 149.99,
    originalPrice: 179.99,
    description: "RGB mechanical keyboard with customizable switches",
    rating: 4.9,
    reviews: 445,
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    image: "/images/electronics.jpg",
    inStock: true
  },
  {
    id: 13,
    name: "Wool Blend Sweater",
    category: "Clothing",
    subcategory: "Tops",
    price: 99.99,
    description: "Cozy wool blend sweater for cold weather",
    rating: 4.6,
    reviews: 189,
    gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    image: "/images/clothing.jpg",
    inStock: true
  },
  {
    id: 14,
    name: "Hiking Boots Pro",
    category: "Shoes",
    subcategory: "Outdoor",
    price: 179.99,
    description: "Waterproof hiking boots with ankle support",
    rating: 4.8,
    reviews: 312,
    gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
    image: "/images/shoes.jpg",
    inStock: true
  },
  {
    id: 15,
    name: "Silk Scarf",
    category: "Accessories",
    subcategory: "Scarves",
    price: 49.99,
    description: "Luxurious silk scarf with elegant patterns",
    rating: 4.5,
    reviews: 134,
    gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
    image: "/images/accessories.jpg",
    inStock: true
  },
  {
    id: 16,
    name: "Scented Candle Set",
    category: "Home",
    subcategory: "Fragrance",
    price: 34.99,
    originalPrice: 44.99,
    description: "Set of 4 aromatherapy scented candles",
    rating: 4.7,
    reviews: 278,
    gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
    image: "/images/home.jpg",
    inStock: true
  },
  {
    id: 17,
    name: "Tablet Stand Adjustable",
    category: "Electronics",
    subcategory: "Accessories",
    price: 39.99,
    description: "Aluminum tablet stand with multiple angles",
    rating: 4.4,
    reviews: 156,
    gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
    image: "/images/electronics.jpg",
    inStock: true
  },
  {
    id: 18,
    name: "Linen Button-Up Shirt",
    category: "Clothing",
    subcategory: "Tops",
    price: 79.99,
    description: "Breathable linen shirt perfect for summer",
    rating: 4.5,
    reviews: 201,
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    image: "/images/clothing.jpg",
    inStock: true,
    isNew: true
  },
  {
    id: 19,
    name: "Slip-On Loafers",
    category: "Shoes",
    subcategory: "Casual",
    price: 99.99,
    description: "Comfortable slip-on loafers for everyday wear",
    rating: 4.6,
    reviews: 245,
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    image: "/images/shoes.jpg",
    inStock: true
  },
  {
    id: 20,
    name: "Leather Wallet",
    category: "Accessories",
    subcategory: "Wallets",
    price: 59.99,
    description: "Slim leather wallet with RFID protection",
    rating: 4.8,
    reviews: 367,
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    image: "/images/accessories.jpg",
    inStock: true
  },
  {
    id: 21,
    name: "Throw Blanket",
    category: "Home",
    subcategory: "Textiles",
    price: 54.99,
    description: "Soft knit throw blanket for cozy evenings",
    rating: 4.7,
    reviews: 189,
    gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    image: "/images/home.jpg",
    inStock: true
  },
  {
    id: 22,
    name: "USB-C Hub Multiport",
    category: "Electronics",
    subcategory: "Computers",
    price: 69.99,
    originalPrice: 89.99,
    description: "7-in-1 USB-C hub with HDMI and card reader",
    rating: 4.5,
    reviews: 234,
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    image: "/images/electronics.jpg",
    inStock: true
  },
  {
    id: 23,
    name: "Yoga Pants",
    category: "Clothing",
    subcategory: "Activewear",
    price: 59.99,
    description: "High-waisted yoga pants with moisture-wicking fabric",
    rating: 4.8,
    reviews: 456,
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    image: "/images/clothing.jpg",
    inStock: true
  },
  {
    id: 24,
    name: "Wall Clock Modern",
    category: "Home",
    subcategory: "Decor",
    price: 39.99,
    description: "Minimalist wall clock with silent movement",
    rating: 4.4,
    reviews: 123,
    gradient: "linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)",
    image: "/images/home.jpg",
    inStock: true
  }
];

export const categories = [
  { name: "All", icon: "Grid" },
  { name: "Electronics", icon: "Monitor" },
  { name: "Clothing", icon: "Shirt" },
  { name: "Shoes", icon: "Footprints" },
  { name: "Accessories", icon: "Watch" },
  { name: "Home", icon: "Home" }
];
