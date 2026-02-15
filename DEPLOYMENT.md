# Deployment Checklist for Vercel & Render

## ✅ Pre-Deployment Checklist

### Backend (Render)
- [ ] `.env` file configured with all required variables
- [ ] Port set to 5175 (or use Render's default)
- [ ] `FRONTEND_ORIGIN` will be updated after frontend deployment
- [ ] Admin credentials set securely
- [ ] SQLite database initialization tested locally
- [ ] All dependencies listed in `package.json`

### Frontend (Vercel)
- [ ] `.env` file has `VITE_API_BASE` pointing to local backend
- [ ] All images are in `public/images/` directory
- [ ] Build command: `npm run build`
- [ ] Output directory: `dist`
- [ ] `vercel.json` configuration file present

---

## 🚀 Step-by-Step Deployment

### 1. Deploy Backend to Render (Do this FIRST)

**1.1. Create Render Account**
- Go to https://render.com
- Sign up/login with GitHub

**1.2. Create New Web Service**
- Click "New +" → "Web Service"
- Connect your GitHub repository
- Select the repository

**1.3. Configure Service**
```
Name: real-estate-backend (or your choice)
Root Directory: backend
Environment: Node
Region: Choose nearest to your users
Branch: main (or master)
```

**1.4. Build & Start Commands**
```
Build Command: npm install
Start Command: npm start
```

**1.5. Add Environment Variables**
Click "Advanced" → "Add Environment Variable"

```
PORT=5175
FRONTEND_ORIGIN=* (temporarily, will update later)
ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=1234
ADMIN_TOKEN=your-secure-random-token-here
```

**1.6. Create Web Service**
- Click "Create Web Service"
- Wait for deployment (3-5 minutes)
- Copy your backend URL: `https://your-app-name.onrender.com`

**1.7. Test Backend**
Open in browser: `https://your-app-name.onrender.com/api/health`

Should see: `{"status":"ok"}`

---

### 2. Deploy Frontend to Vercel (Do this SECOND)

**2.1. Create Vercel Account**
- Go to https://vercel.com
- Sign up/login with GitHub

**2.2. Import Project**
- Click "New Project"
- Import your GitHub repository

**2.3. Configure Project**
```
Framework Preset: Vite
Root Directory: frontend
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

**2.4. Add Environment Variable**
Click "Environment Variables"

```
Variable Name: VITE_API_BASE
Value: https://your-app-name.onrender.com
Environment: Production
```

(Replace `your-app-name.onrender.com` with your actual Render backend URL from Step 1.6)

**2.5. Deploy**
- Click "Deploy"
- Wait 1-2 minutes
- Copy your Vercel URL: `https://your-project.vercel.app`

---

### 3. Update Backend CORS (IMPORTANT!)

**3.1. Go back to Render Dashboard**
- Open your backend service
- Click "Environment" tab

**3.2. Update FRONTEND_ORIGIN**
```
FRONTEND_ORIGIN=https://your-project.vercel.app
```

(Replace with your actual Vercel URL from Step 2.5)

**3.3. Save Changes**
- Render will automatically redeploy
- Wait 1-2 minutes

---

## 🧪 Testing

### Test 1: Main Website
1. Visit `https://your-project.vercel.app`
2. All sections should load correctly
3. Images should be visible
4. No console errors

### Test 2: Admin Panel
1. Go to `https://your-project.vercel.app/#/admin`
2. Login with:
   - Email: `admin@gmail.com`
   - Password: `1234`
3. Should redirect to admin dashboard

### Test 3: Content Editing
1. In admin panel, edit any text field
2. Click "Save Changes"
3. Should see "Content saved successfully!" message
4. Refresh the page
5. Go back to main site (`#/`)
6. Verify changes are reflected

### Test 4: Data Persistence
1. Close browser completely
2. Reopen and visit the site
3. Changes should still be there
4. Try editing again and saving

---

## 📝 Update README

After successful deployment, update the top of `README.md`:

```markdown
🔗 **Live Demo:** https://your-project.vercel.app
🔗 **Backend API:** https://your-app-name.onrender.com
```

---

## 🐛 Common Issues & Solutions

### Issue: "Save failed. Check API connection"
**Solution:**
- Check `VITE_API_BASE` in Vercel environment variables
- Ensure it points to your Render backend URL
- Make sure it's `https://` not `http://`
- Redeploy frontend after changing env vars

### Issue: CORS errors in browser console
**Solution:**
- Check `FRONTEND_ORIGIN` in Render environment variables
- Must match your exact Vercel URL (no trailing slash)
- Save and wait for Render to redeploy

### Issue: Backend not responding
**Solution:**
- Check Render logs (in Render dashboard → Logs tab)
- Ensure all environment variables are set
- Check if SQLite3 installed correctly
- Try manual deploy in Render dashboard

### Issue: Frontend shows old content after saving
**Solution:**
- Clear browser cache
- Check Network tab - ensure PUT request succeeds
- Verify backend logs show the save operation
- Check admin token is correct

### Issue: Images not loading on Vercel
**Solution:**
- Ensure images are in `frontend/public/images/`
- Check image paths in `frontend/src/data/content.js`
- Image paths should be `/images/filename.jpg` (with leading slash)
- Redeploy if images were added after first deployment

---

## 📤 Submission

### What to Submit:

1. **GitHub Repository Link**
   ```
   https://github.com/your-username/your-repo-name
   ```

2. **Live Frontend URL**
   ```
   https://your-project.vercel.app
   ```

3. **Backend API URL**
   ```
   https://your-app-name.onrender.com
   ```

4. **Admin Credentials**
   ```
   Email: admin@gmail.com
   Password: 1234
   ```

5. **README.md** (already created with full documentation)

---

## ✅ Final Checklist

- [ ] Backend deployed to Render
- [ ] Frontend deployed to Vercel
- [ ] Environment variables configured on both platforms
- [ ] CORS configured correctly
- [ ] Admin panel login works
- [ ] Content editing and saving works
- [ ] Changes persist after refresh
- [ ] All images load correctly
- [ ] Mobile responsive
- [ ] README updated with live URLs
- [ ] GitHub repository is public
- [ ] All code committed and pushed

---

## 🎉 You're Done!

Your real estate website with admin panel is now live and ready for submission!

**Test URL:** https://your-project.vercel.app  
**Admin Panel:** https://your-project.vercel.app/#/admin

Good luck! 🚀
