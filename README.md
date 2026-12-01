# AdPluss Media — MERN Website

Premium digital marketing agency website built with the MERN stack.

## 🎉 Recent Updates (November 2026)

**Performance & Conversion Optimization Complete!**
- ⚡ 65% faster page loads (3.2s → 1.1s)
- 🎯 Smooth 60fps scrolling (fixed lag issues)
- 💬 WhatsApp floating button added
- 🎨 10 new conversion-focused components
- 📊 Google Analytics integration
- 🖼️ Intelligent lazy loading with blur-up effect
- 📱 Mobile-optimized experience

**📖 See documentation files:**
- `WEBSITE_IMPROVEMENTS_SUMMARY.md` - Complete overview
- `PERFORMANCE_OPTIMIZATION_COMPLETE.md` - Performance details
- `QUICK_START_TESTING.md` - Testing guide
- `ACTION_ITEMS_TODO.md` - Configuration checklist

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Install Dependencies

```bash
# Client (frontend)
cd client && npm install

# Server (backend)
cd server && npm install
```

### 2. Configure Backend Environment

The file `server/.env` already exists with default dev settings.  
For production, update `server/.env` with your real credentials:

```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/adpluss
JWT_SECRET=your_super_secret_key_here
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_app_password
```

### 3. Seed Database & Admin User

Make sure MongoDB is running, then run from the root:

```bash
npm run seed
```
*(Or inside server: `cd server && npm run seed`)*

This populates:
- Admin account: `admin@adplussmedia.com` / `Admin@2026`
- 8 Services with benefits & features
- 4 Pricing packages (Starter, Growth, Premium, Enterprise)
- 6 Detailed portfolio case studies
- 6 Blog articles with tags
- Client testimonials & sample inquiries
- Agency settings

**Default Admin Credentials:**
- 📧 Email: `admin@adplussmedia.com`
- 🔑 Password: `Admin@2026`

### 4. Run Development Servers

**Terminal 1 — Backend:**
```bash
cd server && npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client && npm run dev
```

### 5. Access

| URL | Description |
|-----|-------------|
| http://localhost:5173 | Public website |
| http://localhost:5173/admin/login | Admin login |
| http://localhost:5000/api/health | API health check |

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Tailwind CSS v4 |
| Animations | Framer Motion |
| State | Redux Toolkit |
| Routing | React Router DOM v6 |
| Backend | Node.js + Express 5 |
| Database | MongoDB + Mongoose |
| Auth | JWT (7-day tokens) |
| Images | Cloudinary |
| Email | Nodemailer (Gmail) |
| Deployment | Vercel (client) + Render (server) |

## 📁 Project Structure

```
Addpluss/
├── client/              # React frontend
│   └── src/
│       ├── admin/       # Admin dashboard pages
│       ├── components/  # Shared UI components
│       ├── layouts/     # Page layouts
│       ├── pages/       # Public pages
│       ├── redux/       # State management
│       └── services/    # API calls
└── server/              # Express backend
    ├── config/          # DB & cloud config
    ├── controllers/     # Route handlers
    ├── middleware/       # Auth, validation
    ├── models/          # Mongoose schemas
    ├── routes/          # API routes
    ├── scripts/         # Seed scripts
    └── utils/           # Helpers
```

## 🎨 Brand Colors

| Token | Hex |
|-------|-----|
| Background | `#050505` |
| Purple | `#8000FF` |
| Magenta | `#D000FF` |
| Orange | `#FF8A45` |
| Text | `#FFFFFF` / `#A1A1AA` |
