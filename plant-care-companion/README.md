# 🌿 Plant Care Companion

A full-stack MERN application to track and manage your plants and their care schedules.

## Features
- User Authentication (Signup/Login with JWT)
- Add, Edit, Delete Plants (CRUD)
- Care Logs per plant (watering, fertilizing, pruning)
- Protected Routes
- Clean Tailwind CSS UI

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT + bcryptjs

---

## 🚀 Getting Started

### Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Fill in MONGO_URI and JWT_SECRET in .env
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
cp .env.example .env
# Fill in VITE_API_URL in .env (use http://localhost:5000/api for local dev)
npm run dev
```

---

## 🌐 Deployment

### Backend → Render
1. Push `server/` to GitHub
2. Create Web Service on [render.com](https://render.com)
3. Set environment variables: `MONGO_URI`, `JWT_SECRET`, `PORT=5000`
4. Build: `npm install` | Start: `node server.js`

### Frontend → Vercel
1. Push `client/` to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Set env variable: `VITE_API_URL=https://your-render-url.onrender.com/api`
4. Deploy ✅

---

## 📁 Project Structure
```
plant-care-companion/
├── client/               # React frontend
│   └── src/
│       ├── api/          # Axios instance
│       ├── components/   # Navbar, PlantCard, ProtectedRoute
│       ├── context/      # AuthContext
│       └── pages/        # Login, Signup, Dashboard, AddPlant, EditPlant, PlantDetail
└── server/               # Node/Express backend
    ├── config/           # MongoDB connection
    ├── controllers/      # Auth, Plant, CareLog logic
    ├── middleware/        # JWT auth middleware
    ├── models/           # User, Plant, CareLog schemas
    └── routes/           # API routes
```
