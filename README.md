# Real Estate Website with Admin Panel

A full-stack real estate website featuring a modern landing page and an admin panel for dynamic content management.

🔗 **Live Demo:** [Add your Vercel URL here]  
🔗 **Backend API:** [Add your Render URL here]

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Admin Credentials](#admin-credentials)
- [Local Development](#local-development)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)

---

## 🎯 Overview

This project replicates a real estate landing page with the following capabilities:
- **Dynamic Content Management**: Admin panel to edit all text content
- **Responsive Design**: Mobile-first, fully responsive layout
- **Modern UI**: Clean, professional design matching reference specifications
- **Persistent Storage**: SQLite database for content storage
- **RESTful API**: Express backend with CORS support

---

## ✨ Features

### Frontend
- ✅ Hero section with pricing cards
- ✅ Project overview with image collage
- ✅ Connectivity & amenities showcase
- ✅ Floor plans with interactive tabs
- ✅ Construction updates timeline
- ✅ FAQ accordion
- ✅ Admin panel with authentication

### Backend
- ✅ RESTful API with Express.js
- ✅ SQLite database for content persistence
- ✅ CORS-enabled for cross-origin requests
- ✅ Token-based admin authentication
- ✅ Auto-initialization with seed data

---

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite
- CSS3 (Custom Properties, Grid, Flexbox)
- Hash-based routing

**Backend:**
- Node.js
- Express.js
- SQLite3
- CORS middleware

---

## 🔐 Admin Credentials

```
Email: admin@gmail.com
Password: 1234
```

**Access Admin Panel:**
- Local: `http://localhost:5174/#/admin`
- Production: `https://your-domain.vercel.app/#/admin`

---

## 💻 Local Development

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd assesment
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create `.env` file (or copy from `.env.example`):
```env
PORT=5175
FRONTEND_ORIGIN=*
ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=1234
ADMIN_TOKEN=admin-secret-token-change-in-production
```

Start the backend server:
```bash
npm run dev
```

Backend will run on **http://localhost:5175**

### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create `.env` file:
```env
VITE_API_BASE=http://localhost:5175
```

Start the frontend development server:
```bash
npm run dev
```

Frontend will run on **http://localhost:5174**

### 4. Access the Application

- **Main Website:** http://localhost:5174
- **Admin Panel:** http://localhost:5174/#/admin
- **Backend API:** http://localhost:5175/api/health

---

## 🚀 Deployment

### Deploy Backend to Render

1. **Create a new Web Service** on [Render](https://render.com)

2. **Connect your GitHub repository**

3. **Configure the service:**
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** `Node`

4. **Add Environment Variables:**
   ```
   PORT=5175
   FRONTEND_ORIGIN=https://your-frontend-url.vercel.app
   ADMIN_EMAIL=admin@gmail.com
   ADMIN_PASSWORD=1234
   ADMIN_TOKEN=your-secure-token-here
   ```

5. **Deploy** and copy your backend URL (e.g., `https://your-app.onrender.com`)

### Deploy Frontend to Vercel

1. **Install Vercel CLI** (optional):
   ```bash
   npm install -g vercel
   ```

2. **Deploy via Vercel Dashboard:**
   - Go to [Vercel](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

3. **Add Environment Variable:**
   ```
   VITE_API_BASE=https://your-backend.onrender.com
   ```
   *(Replace with your actual Render backend URL)*

4. **Deploy** and your site will be live at `https://your-project.vercel.app`

### Post-Deployment Steps

1. **Update Backend CORS:**
   - In Render dashboard, update `FRONTEND_ORIGIN` to your Vercel URL
   - Example: `https://your-project.vercel.app`

2. **Test the Admin Panel:**
   - Visit `https://your-project.vercel.app/#/admin`
   - Login with admin credentials
   - Edit content and save
   - Verify changes persist after refresh

3. **Update README:**
   - Add your live URLs at the top of this README

---

## 📁 Project Structure

```
assesment/
├── backend/
│   ├── db.js                 # SQLite database wrapper
│   ├── server.js             # Express server & API routes
│   ├── seed.json             # Initial content data
│   ├── package.json          # Backend dependencies
│   ├── .env.example          # Environment variables template
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   │   └── images/           # Static image assets
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── AdminPanel.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── OverviewSection.jsx
│   │   │   └── ... (other sections)
│   │   ├── data/
│   │   │   └── content.js    # Fallback content & image paths
│   │   ├── hooks/
│   │   │   └── useHashRoute.js
│   │   ├── App.jsx           # Main app component
│   │   ├── App.css           # Global styles
│   │   ├── index.css         # Reset & typography
│   │   └── main.jsx          # React entry point
│   ├── package.json          # Frontend dependencies
│   ├── vite.config.js        # Vite configuration
│   ├── vercel.json           # Vercel deployment config
│   ├── .env.example          # Environment variables template
│   └── .gitignore
│
└── README.md                 # This file
```

---

## 📡 API Documentation

### Base URL
- **Local:** `http://localhost:5175`
- **Production:** `https://your-backend.onrender.com`

### Endpoints

#### 1. Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "status": "ok"
}
```

---

#### 2. Admin Login
```http
POST /api/login
Content-Type: application/json

{
  "email": "admin@gmail.com",
  "password": "1234"
}
```

**Success Response (200):**
```json
{
  "token": "admin-token"
}
```

**Error Response (401):**
```json
{
  "message": "Invalid credentials"
}
```

---

#### 3. Get Content
```http
GET /api/content
```

**Response (200):**
```json
{
  "nav": { ... },
  "hero": { ... },
  "overview": { ... },
  "connectivity": [ ... ],
  "amenities": { ... },
  "explore": [ ... ],
  "floorPlans": { ... },
  "developer": { ... },
  "updates": [ ... ],
  "faqs": [ ... ],
  "footer": { ... }
}
```

---

#### 4. Update Content (Admin Only)
```http
PUT /api/content
Content-Type: application/json
x-auth-token: admin-token

{
  "nav": { ... },
  "hero": { ... },
  // ... full content object
}
```

**Success Response (200):**
```json
{
  "status": "saved"
}
```

**Error Response (401):**
```json
{
  "message": "Unauthorized"
}
```

---

## 🎨 Customization

### Changing Images

All images are located in `frontend/public/images/`. To change an image:

1. Replace the file in `public/images/`
2. Keep the same filename, or update the path in `frontend/src/data/content.js`
3. Rebuild and redeploy

### Changing Admin Credentials

Update environment variables:

**Backend (.env):**
```env
ADMIN_EMAIL=your-email@example.com
ADMIN_PASSWORD=your-secure-password
ADMIN_TOKEN=your-secure-token
```

Restart the backend server.

---

## 🐛 Troubleshooting

### "Save failed. Check API connection."
- ✅ Ensure backend is running
- ✅ Check `VITE_API_BASE` in frontend `.env`
- ✅ Verify CORS settings allow your frontend origin
- ✅ Check browser console for specific errors

### Backend not starting
- ✅ Ensure port 5175 is not in use
- ✅ Check `.env` file exists with correct values
- ✅ Run `npm install` in backend directory
- ✅ Check for SQLite3 installation errors

### Frontend shows no data
- ✅ Ensure backend is accessible at the URL in `VITE_API_BASE`
- ✅ Check network tab for failed API calls
- ✅ Fallback content should display if backend is unreachable

---

## 📝 License

This project is created as an assignment and is for educational purposes.

---

## 👤 Author

**Your Name**  
📧 Email: your-email@example.com  
🔗 GitHub: [your-username](https://github.com/your-username)

---

## 🙏 Acknowledgments

- Design reference provided for assignment
- Built with modern React and Node.js best practices
- Deployed on Vercel and Render platforms

---

**Made with ❤️ for the Real Estate Assignment**

