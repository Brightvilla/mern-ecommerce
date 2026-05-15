# MyShop — MERN E-Commerce Platform

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Features](#features)
5. [API Reference](#api-reference)
6. [Environment Variables](#environment-variables)
7. [Local Development](#local-development)
8. [Deployment](#deployment)
9. [Payment Integration](#payment-integration)
10. [Security](#security)
11. [Known Limitations & Roadmap](#known-limitations--roadmap)

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT (React + Vite)               │
│  Login/Register → JWT stored in localStorage            │
│  Home (24+ products, category filter, Walmart grid)     │
│  Cart (PayPal Sandbox checkout, order summary)          │
│  Parallax login background (framer-motion)              │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP (axios) → port 5001
┌────────────────────▼────────────────────────────────────┐
│                  SERVER (Node.js + Express)              │
│  helmet · morgan · compression · cors                   │
│  /api/auth  → register, login, update-password (JWT)    │
│  /api/products → GET all, POST new                      │
└────────────────────┬────────────────────────────────────┘
                     │ Mongoose ODM
┌────────────────────▼────────────────────────────────────┐
│              MongoDB Atlas (cloud)                      │
│  Collections: users, products                           │
└─────────────────────────────────────────────────────────┘
```

---

## Tech Stack

| Layer       | Technology                          | Version  |
|-------------|-------------------------------------|----------|
| Frontend    | React                               | 18.3.x   |
| Bundler     | Vite                                | 5.3.x    |
| Routing     | React Router DOM                    | 6.24.x   |
| Animation   | Framer Motion                       | 12.x     |
| HTTP Client | Axios                               | 1.7.x    |
| Payment     | @paypal/react-paypal-js             | 9.2.x    |
| Fonts       | Montserrat · Roboto · Open Sans     | Google   |
| Backend     | Node.js + Express                   | 4.19.x   |
| Database    | MongoDB Atlas + Mongoose            | 8.5.x    |
| Auth        | JWT (jsonwebtoken) + bcryptjs       | 9.x / 2.x|
| Security    | helmet · cors · compression         | latest   |
| Dev Server  | nodemon                             | 3.1.x    |

---

## Project Structure

```
mern-ecommerce/
├── client/                         # React + Vite frontend
│   ├── src/
│   │   ├── assets/
│   │   │   └── Screenshot From 2026-05-15 18-29-54.png  # Login logo
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Sticky nav, yellow brand, cart badge
│   │   │   └── ProductCard.jsx     # Compact card, category badge, stock badges
│   │   ├── pages/
│   │   │   ├── Login.jsx           # Parallax bg, JWT auth, framer-motion card
│   │   │   ├── Register.jsx        # User registration, redirects to login
│   │   │   ├── Home.jsx            # 24 static + DB products, category filter
│   │   │   └── Cart.jsx            # PayPal checkout, order summary, remove items
│   │   ├── App.jsx                 # BrowserRouter, PrivateRoute guard
│   │   ├── index.css               # Global styles, Google Fonts, responsive
│   │   └── main.jsx                # React DOM entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                         # Express REST API
│   ├── models/
│   │   ├── User.js                 # name, email (unique), password (hashed)
│   │   └── Product.js              # name, price, image, description, stock, category
│   ├── routes/
│   │   ├── authRoutes.js           # POST /register, POST /login, PUT /update-password
│   │   └── productRoutes.js        # GET /, POST /
│   ├── server.js                   # Express app, middleware, MongoDB connection
│   ├── .env                        # Environment variables (never commit)
│   └── package.json
│
└── README.md
```

---

## Features

### Authentication
- JWT-based stateless auth, token stored in `localStorage`
- Passwords hashed with `bcryptjs` (salt rounds: 10)
- Protected routes via `PrivateRoute` component — redirects to `/login` if no token
- `update-password` endpoint protected by `authMiddleware` (Bearer token required)

### Product Catalog
- 24 static products across 8 categories: Electronics, Fashion, Beauty, Home, Sports, Toys, Grocery
- Dynamic products fetched from MongoDB and merged with static list
- Category filter bar (horizontal scroll, pill buttons)
- Walmart-style compact grid: `minmax(200px, 1fr)` auto-fill
- Per-card: category badge, low stock warning, out-of-stock disable

### Cart & Checkout
- Cart persisted in `localStorage` (survives page refresh)
- Remove individual items or clear entire cart
- Sticky order summary sidebar with subtotal, free shipping, total
- PayPal Sandbox integration — creates order, captures payment, clears cart on success

### Login Page
- 30 floating product images with independent left/right infinite animation (framer-motion)
- Each image has unique travel distance, speed, rotation, and delay — no crossover
- Radial dark overlay keeps login card readable
- Login card animates in on mount (opacity + translateY)

### UI/Typography
- Montserrat — headings, brand, buttons, prices
- Roboto — body text
- Open Sans — descriptions, labels, nav links
- Responsive breakpoints at 768px

---

## API Reference

### Auth — `/api/auth`

| Method | Endpoint           | Body                          | Auth     | Response                    |
|--------|--------------------|-------------------------------|----------|-----------------------------|
| POST   | `/register`        | `{name, email, password}`     | None     | `{message}`                 |
| POST   | `/login`           | `{email, password}`           | None     | `{token, user}`             |
| PUT    | `/update-password` | `{password}`                  | Bearer   | `{message}`                 |

### Products — `/api/products`

| Method | Endpoint | Body                                          | Auth | Response         |
|--------|----------|-----------------------------------------------|------|------------------|
| GET    | `/`      | —                                             | None | `[products]`     |
| POST   | `/`      | `{name, price, image, description, stock, category}` | None | `product`  |

---

## Environment Variables

### `server/.env`
```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/myshop
JWT_SECRET=<strong-random-secret-min-32-chars>
PORT=5001
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

> ⚠️ Never commit `.env` to version control. Add to `.gitignore`.

---

## Local Development

### Prerequisites
- Node.js >= 18.x
- npm >= 9.x
- MongoDB Atlas account (free tier works)

### Setup

```bash
# Terminal 1 — Backend
cd server
npm install
npm run dev
# → Server running on port 5001
# → MongoDB Connected

# Terminal 2 — Frontend
cd client
npm install
npm run dev
# → http://localhost:5173

# Terminal 3 — Create first user
curl -s -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@myshop.com","password":"admin1234"}'
```

---

## Deployment

### Frontend → Vercel (recommended)

```bash
cd client
npm run build          # outputs to dist/
# Push to GitHub, connect repo to vercel.com
# Set build command: npm run build
# Set output directory: dist
# Add env var: VITE_API_URL=https://your-backend.onrender.com
```

### Backend → Render (recommended free tier)

```bash
# On render.com:
# New Web Service → connect GitHub repo
# Root directory: server
# Build command: npm install
# Start command: node server.js
# Add all .env variables in Render dashboard
```

### Backend → Railway

```bash
npm install -g @railway/cli
railway login
cd server
railway init
railway up
railway variables set MONGO_URI=... JWT_SECRET=... PORT=5001
```

### Docker (optional)

```dockerfile
# server/Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5001
CMD ["node", "server.js"]
```

```bash
docker build -t myshop-server ./server
docker run -p 5001:5001 --env-file server/.env myshop-server
```

---

## Payment Integration

PayPal Sandbox is integrated via `@paypal/react-paypal-js`.

### Current Setup (Sandbox/Testing)
- Client ID: `sb` (PayPal sandbox test mode)
- No real money is charged
- Use PayPal sandbox test accounts from [developer.paypal.com](https://developer.paypal.com)

### Go Live (Production)
1. Create app at [developer.paypal.com](https://developer.paypal.com)
2. Get your **Live Client ID**
3. Replace `"sb"` in `Cart.jsx`:
```jsx
<PayPalScriptProvider options={{ "client-id": "YOUR_LIVE_CLIENT_ID", currency: "USD" }}>
```

### Alternative Free Payment Platforms
| Platform   | Free Tier | Notes                              |
|------------|-----------|------------------------------------|
| PayPal     | ✅ Yes    | Sandbox built-in, easy React SDK   |
| Stripe     | ✅ Yes    | Best DX, requires backend endpoint |
| Flutterwave| ✅ Yes    | Best for African markets           |
| Paystack   | ✅ Yes    | Nigeria/Ghana/South Africa         |

---

## Security

| Concern              | Implementation                                      |
|----------------------|-----------------------------------------------------|
| Password storage     | bcryptjs hash, salt rounds 10                       |
| Auth tokens          | JWT, 7-day expiry, signed with secret               |
| HTTP headers         | helmet middleware (XSS, clickjacking, MIME sniff)   |
| CORS                 | Restricted to `CLIENT_URL` env variable             |
| Route protection     | `authMiddleware` on sensitive endpoints             |
| Input validation     | Mongoose schema validation + duplicate email check  |

### Known Security Gaps (for production hardening)
- No rate limiting on `/login` (add `express-rate-limit`)
- JWT stored in `localStorage` (vulnerable to XSS — consider `httpOnly` cookies)
- No input sanitization middleware (add `express-validator`)
- No HTTPS enforcement (handled by Render/Vercel in production)

---

## Known Limitations & Roadmap

### Current Limitations
- Cart state is `localStorage` only — not persisted to DB per user
- No product search or sort functionality
- No admin dashboard for product management
- PayPal is sandbox only — needs live credentials for production
- No order history stored in DB after payment

### Recommended Next Steps
| Priority | Feature                          | Complexity |
|----------|----------------------------------|------------|
| High     | Rate limiting on auth routes     | Low        |
| High     | Store orders in MongoDB          | Medium     |
| High     | Switch JWT to httpOnly cookies   | Medium     |
| Medium   | Product search + sort            | Low        |
| Medium   | Admin dashboard (CRUD products)  | High       |
| Medium   | User profile page                | Medium     |
| Low      | Email confirmation on register   | Medium     |
| Low      | Product reviews/ratings          | High       |
