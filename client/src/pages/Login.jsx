import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/Screenshot From 2026-05-15 18-29-54.png";

const PARALLAX_ITEMS = [
  { src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=280&auto=format&q=80", x: "3%",   top: "4%",   size: 110, rotate: -12, speed: 0.18, travel: 40  },
  { src: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=280&auto=format&q=80", x: "82%",  top: "4%",   size: 105, rotate: 10,  speed: 0.22, travel: -40 },
  { src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=280&auto=format&q=80", x: "3%",   top: "30%",  size: 110, rotate: 8,   speed: 0.14, travel: 40  },
  { src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=280&auto=format&q=80", x: "82%",  top: "30%",  size: 108, rotate: -8,  speed: 0.26, travel: -40 },
  { src: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=280&auto=format&q=80", x: "42%",  top: "2%",   size: 100, rotate: 5,   speed: 0.20, travel: 35  },
  { src: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=280&auto=format&q=80", x: "3%",   top: "56%",  size: 105, rotate: -6,  speed: 0.16, travel: 40  },
  { src: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=280&auto=format&q=80", x: "82%",  top: "56%",  size: 108, rotate: 14,  speed: 0.24, travel: -40 },
  { src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=280&auto=format&q=80", x: "42%",  top: "30%",  size: 100, rotate: -10, speed: 0.19, travel: -35 },
  { src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=280&auto=format&q=80", x: "3%",   top: "80%",  size: 105, rotate: 7,   speed: 0.21, travel: 40  },
  { src: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=280&auto=format&q=80", x: "82%",  top: "80%",  size: 108, rotate: -5,  speed: 0.17, travel: -40 },
  { src: "https://images.unsplash.com/photo-1585565804112-f201f68c48b4?w=280&auto=format&q=80", x: "42%",  top: "58%",  size: 100, rotate: 11,  speed: 0.23, travel: 35  },
  { src: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=280&auto=format&q=80", x: "20%",  top: "4%",   size: 105, rotate: -9,  speed: 0.15, travel: 40  },
  { src: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=280&auto=format&q=80", x: "62%",  top: "4%",   size: 105, rotate: 6,   speed: 0.25, travel: -40 },
  { src: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=280&auto=format&q=80", x: "20%",  top: "30%",  size: 100, rotate: -13, speed: 0.18, travel: 40  },
  { src: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=280&auto=format&q=80", x: "62%",  top: "30%",  size: 100, rotate: -7,  speed: 0.22, travel: -40 },
  { src: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=280&auto=format&q=80", x: "20%",  top: "56%",  size: 105, rotate: -4,  speed: 0.27, travel: 40  },
  { src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=280&auto=format&q=80", x: "62%",  top: "56%",  size: 108, rotate: 9,   speed: 0.20, travel: -40 },
  { src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=280&auto=format&q=80", x: "20%",  top: "80%",  size: 105, rotate: -11, speed: 0.19, travel: 40  },
  { src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=280&auto=format&q=80", x: "62%",  top: "80%",  size: 95,  rotate: 15,  speed: 0.13, travel: -40 },
  { src: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=280&auto=format&q=80", x: "42%",  top: "85%",  size: 100, rotate: 12,  speed: 0.16, travel: 35  },
  { src: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=280&auto=format&q=80", x: "3%",   top: "17%",  size: 105, rotate: -8,  speed: 0.21, travel: 40  },
  { src: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=280&auto=format&q=80", x: "82%",  top: "17%",  size: 108, rotate: 6,   speed: 0.15, travel: -40 },
  { src: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=280&auto=format&q=80", x: "20%",  top: "17%",  size: 100, rotate: -14, speed: 0.28, travel: 40  },
  { src: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=280&auto=format&q=80", x: "62%",  top: "17%",  size: 105, rotate: 10,  speed: 0.17, travel: -40 },
  { src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=280&auto=format&q=80", x: "42%",  top: "17%",  size: 100, rotate: -6,  speed: 0.23, travel: 35  },
  { src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=280&auto=format&q=80", x: "3%",   top: "43%",  size: 105, rotate: 13,  speed: 0.19, travel: 40  },
  { src: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=280&auto=format&q=80", x: "82%",  top: "43%",  size: 108, rotate: -9,  speed: 0.14, travel: -40 },
  { src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=280&auto=format&q=80", x: "20%",  top: "43%",  size: 100, rotate: 7,   speed: 0.26, travel: 40  },
  { src: "https://images.unsplash.com/photo-1585565804112-f201f68c48b4?w=280&auto=format&q=80", x: "62%",  top: "43%",  size: 105, rotate: -12, speed: 0.18, travel: -40 },
  { src: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=280&auto=format&q=80", x: "42%",  top: "43%",  size: 100, rotate: 5,   speed: 0.22, travel: -35 },
];

function ParallaxImage({ item }) {
  return (
    <motion.div
      style={{
        position: "absolute",
        left: item.x,
        top: item.top,
        rotate: item.rotate,
        zIndex: 1,
        willChange: "transform",
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: [0, item.travel, 0],
      }}
      transition={{
        opacity: { duration: 1 },
        scale: { duration: 1 },
        x: {
          duration: item.speed * 18 + 4,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: item.speed * 5,
        },
      }}
    >
      <img
        src={item.src}
        alt="product"
        style={{
          width: item.size,
          height: item.size,
          objectFit: "cover",
          borderRadius: "18px",
          boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
          border: "3px solid rgba(255,255,255,0.12)",
          display: "block",
        }}
      />
    </motion.div>
  );
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("http://localhost:5001/api/auth/login", { email, password });
      onLogin(res.data.token);
      navigate("/");
    } catch {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {PARALLAX_ITEMS.map((item, i) => (
        <ParallaxImage key={i} item={item} />
      ))}
      <div className="login-page-overlay" />

      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{ zIndex: 3 }}
      >
        <div className="login-brand">
          <img src={logo} alt="MyShop" className="login-logo" />
          <h1>My Online Shop</h1>
          <p>Sign in to continue shopping</p>
        </div>

        <form onSubmit={handleLogin}>
          {error && <div className="login-error">{error}</div>}

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "16px", fontSize: "0.88rem", color: "#f5deb3" }}>
          No account? <Link to="/register" style={{ color: "white", fontWeight: 600 }}>Register</Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Login;
