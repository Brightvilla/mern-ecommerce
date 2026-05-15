import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

const CATEGORIES = [
  { label: "All",         icon: "🏪" },
  { label: "Electronics", icon: "📱" },
  { label: "Fashion",     icon: "👗" },
  { label: "Beauty",      icon: "💄" },
  { label: "Home",        icon: "🏠" },
  { label: "Sports",      icon: "⚽" },
  { label: "Toys",        icon: "🧸" },
  { label: "Grocery",     icon: "🛒" },
];

const STATIC_PRODUCTS = [
  { _id: "s1",  name: "iPhone 15 Pro",          price: 999,  category: "Electronics", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&auto=format&q=80", description: "Latest Apple flagship with titanium design", stock: 10 },
  { _id: "s2",  name: "Samsung 4K Smart TV",     price: 649,  category: "Electronics", image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400&auto=format&q=80", description: "55-inch QLED display with smart features", stock: 5  },
  { _id: "s3",  name: "Sony WH-1000XM5",         price: 349,  category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&q=80", description: "Industry-leading noise cancelling headphones", stock: 8  },
  { _id: "s4",  name: "MacBook Air M2",           price: 1099, category: "Electronics", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&q=80", description: "Supercharged by M2 chip, all-day battery", stock: 4  },
  { _id: "s5",  name: "Nike Air Max 270",         price: 150,  category: "Fashion",     image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&q=80", description: "Iconic Air cushioning for all-day comfort", stock: 20 },
  { _id: "s6",  name: "Levi's 501 Jeans",         price: 89,   category: "Fashion",     image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&auto=format&q=80", description: "Original straight fit, timeless style", stock: 15 },
  { _id: "s7",  name: "Leather Handbag",          price: 129,  category: "Fashion",     image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&auto=format&q=80", description: "Premium tan leather shoulder bag", stock: 7  },
  { _id: "s8",  name: "Adidas Ultraboost 23",     price: 180,  category: "Fashion",     image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&auto=format&q=80", description: "Responsive Boost midsole running shoe", stock: 12 },
  { _id: "s9",  name: "Chanel No.5 Perfume",      price: 149,  category: "Beauty",      image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&auto=format&q=80", description: "Iconic floral aldehyde fragrance", stock: 6  },
  { _id: "s10", name: "Dyson Airwrap",             price: 599,  category: "Beauty",      image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&auto=format&q=80", description: "Style and dry with no extreme heat", stock: 3  },
  { _id: "s11", name: "La Mer Moisturizer",        price: 195,  category: "Beauty",      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&auto=format&q=80", description: "Legendary healing moisturizing cream", stock: 9  },
  { _id: "s12", name: "IKEA Desk Lamp",            price: 39,   category: "Home",        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&auto=format&q=80", description: "Adjustable LED desk lamp, energy saving", stock: 25 },
  { _id: "s13", name: "Nespresso Machine",         price: 199,  category: "Home",        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&auto=format&q=80", description: "Barista-quality coffee at home", stock: 8  },
  { _id: "s14", name: "KitchenAid Mixer",          price: 449,  category: "Home",        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&auto=format&q=80", description: "Professional 5-quart stand mixer", stock: 4  },
  { _id: "s15", name: "Yoga Mat Pro",              price: 68,   category: "Sports",      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&auto=format&q=80", description: "Non-slip premium yoga mat 6mm thick", stock: 18 },
  { _id: "s16", name: "Garmin Forerunner 255",     price: 349,  category: "Sports",      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&q=80", description: "GPS running smartwatch with health tracking", stock: 6  },
  { _id: "s17", name: "Dumbbell Set 20kg",         price: 89,   category: "Sports",      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&auto=format&q=80", description: "Adjustable cast iron dumbbell set", stock: 10 },
  { _id: "s18", name: "LEGO Technic Set",          price: 129,  category: "Toys",        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&auto=format&q=80", description: "Advanced building set for ages 10+", stock: 14 },
  { _id: "s19", name: "Nintendo Switch OLED",      price: 349,  category: "Toys",        image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&auto=format&q=80", description: "Vibrant 7-inch OLED screen gaming console", stock: 5  },
  { _id: "s20", name: "Organic Coffee Beans",      price: 24,   category: "Grocery",     image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&auto=format&q=80", description: "Single origin Ethiopian Yirgacheffe 500g", stock: 30 },
  { _id: "s21", name: "Wireless Keyboard",         price: 79,   category: "Electronics", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&q=80", description: "Slim Bluetooth keyboard multi-device", stock: 11 },
  { _id: "s22", name: "Ray-Ban Sunglasses",        price: 169,  category: "Fashion",     image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&auto=format&q=80", description: "Classic Wayfarer UV400 protection", stock: 9  },
  { _id: "s23", name: "Instant Pot Duo",           price: 99,   category: "Home",        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&auto=format&q=80", description: "7-in-1 electric pressure cooker 6Qt", stock: 7  },
  { _id: "s24", name: "Canon EOS R50",             price: 679,  category: "Electronics", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&auto=format&q=80", description: "Mirrorless camera 24.2MP APS-C sensor", stock: 3  },
  { _id: "s25", name: "AirPods Pro 2nd Gen",       price: 249,  category: "Electronics", image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&auto=format&q=80", description: "Active noise cancellation, adaptive audio", stock: 14 },
  { _id: "s26", name: "Lululemon Leggings",         price: 98,   category: "Fashion",     image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&auto=format&q=80", description: "High-waist align leggings, buttery soft", stock: 20 },
  { _id: "s27", name: "Vitamix Blender",            price: 449,  category: "Home",        image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&auto=format&q=80", description: "Professional-grade 64oz high-performance blender", stock: 6  },
];

function Home() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart") || "[]"));
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    axios.get("http://localhost:5001/api/products")
      .then((res) => setProducts([...STATIC_PRODUCTS, ...res.data]))
      .catch(() => setProducts(STATIC_PRODUCTS));
  }, []);

  const addToCart = (product) => {
    const updated = [...cart, product];
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const filtered = activeCategory === "All"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <>
      <div className="hero">
        <div className="hero-text">
          <h1>New Arrivals 🔥</h1>
          <p>Top quality products at unbeatable prices</p>
        </div>
      </div>

      <div className="category-bar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.label}
            className={`cat-btn ${activeCategory === cat.label ? "active" : ""}`}
            onClick={() => setActiveCategory(cat.label)}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      <div className="container">
        <h2 className="section-title">Featured Products <span className="product-count">({filtered.length})</span></h2>
        <div className="grid">
          {filtered.map((p) => (
            <ProductCard key={p._id} product={p} onAddToCart={addToCart} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Home;
