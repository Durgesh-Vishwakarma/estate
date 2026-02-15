# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### 1. Start Backend (Terminal 1)

```bash
cd backend
npm install
npm run dev
```

✅ Backend running at: http://localhost:5175

---

### 2. Start Frontend (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend running at: http://localhost:5174

---

### 3. Access the Application

**Main Website:**  
http://localhost:5174

**Admin Panel:**  
http://localhost:5174/#/admin

**Login Credentials:**
- Email: `admin@gmail.com`
- Password: `1234`

---

## 📁 Environment Files

### Backend `.env`
```env
PORT=5175
FRONTEND_ORIGIN=*
ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=1234
ADMIN_TOKEN=admin-secret-token-change-in-production
```

### Frontend `.env`
```env
VITE_API_BASE=http://localhost:5175
```

---

## 🔧 Troubleshooting

**Backend won't start?**
- Check if port 5175 is available
- Make sure you're in the `backend` directory
- Run `npm install` again

**Frontend won't start?**
- Check if port 5174 is available
- Make sure you're in the `frontend` directory
- Run `npm install` again

**Can't save in admin panel?**
- Make sure backend is running
- Check browser console for errors
- Verify `.env` files are created

---

## 📚 Full Documentation

See [README.md](README.md) for complete documentation.

See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment instructions.
