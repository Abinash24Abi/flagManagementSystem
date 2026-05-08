# Feature Flag Management System (Multi-Tenant SaaS)

A professional-grade portfolio project demonstrating backend architecture, API design, JWT authentication, and multi-tenant data isolation.

## 🚀 Project Structure
```
feature-flag-system/
├── backend/                # Node.js + Express + MongoDB
├── super-admin-frontend/   # Create & manage organizations
├── admin-frontend/         # Manage feature flags for specific orgs
└── user-frontend/          # Check feature status (public tool)
```

## 🛠️ Tech Stack
- **Frontend**: React.js + Vite + Framer Motion (Animations) + Lucide (Icons)
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT (Custom Middleware) + Bcryptjs

## 🚦 Getting Started

### 1. Backend Setup
```bash
cd backend
npm install
# Ensure you have MongoDB running locally or update .env with your Atlas URI
npm start
```

### 2. Frontend Setup (Repeat for all three)
Open three separate terminals:
```bash
# Terminal 1: Super Admin
cd super-admin-frontend
npm run dev

# Terminal 2: Organization Admin
cd admin-frontend
npm run dev

# Terminal 3: End User
cd user-frontend
npm run dev
```

## 🔐 Credentials
- **Super Admin**: `admin@gmail.com` / `123456`
- **Org Admin**: Create via Signup in the Admin Frontend.

## ✨ Key Features
- **Multi-tenancy**: Complete data separation using MongoDB indexing and JWT organization scoping.
- **Premium UI**: Modern dark theme with glassmorphism, responsive layouts, and smooth micro-animations.
- **Role-Based Access**: Specialized consoles for global admins vs organization admins.
