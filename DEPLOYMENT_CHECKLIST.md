# Pre-Deployment Checklist

## Backend (Render)

- [ ] Create MongoDB Atlas cluster
  - [ ] Get connection string
  - [ ] Add IP whitelist (0.0.0.0/0 for testing)
  - [ ] Create database user credentials

- [ ] Create GitHub repository for backend
  - [ ] Push to `main` branch
  - [ ] Verify `.gitignore` excludes `.env`
  - [ ] Verify `package.json` has correct scripts

- [ ] Set up Render deployment
  - [ ] Connect GitHub to Render
  - [ ] Set Build Command: `npm install`
  - [ ] Set Start Command: `npm start`
  - [ ] Add environment variables:
    - [ ] `NODE_ENV` = production
    - [ ] `MONGODB_URI` = MongoDB Atlas connection string
    - [ ] `DB_NAME` = emaildb
    - [ ] `EMAIL_USER` = your email
    - [ ] `EMAIL_PASSWORD` = app password
    - [ ] `FRONTEND_URL` = (add after frontend deployment)
    - [ ] `CORS_ORIGIN` = (add after frontend deployment)
  - [ ] Deploy and verify logs
  - [ ] Note backend URL

---

## Frontend (Vercel)

- [ ] Update API URL in code (done)
  - [ ] `App.jsx` uses `import.meta.env.VITE_API_URL`

- [ ] Create GitHub repository for frontend
  - [ ] Push to `main` branch
  - [ ] Verify `.gitignore` excludes `.env`
  - [ ] Verify `.env.example` exists

- [ ] Set up Vercel deployment
  - [ ] Connect GitHub to Vercel
  - [ ] Framework: Vite (auto-detected)
  - [ ] Build Command: `npm run build`
  - [ ] Output Directory: `dist`
  - [ ] Add environment variable:
    - [ ] `VITE_API_URL` = Backend Render URL
  - [ ] Deploy and verify
  - [ ] Note frontend URL

---

## Post-Deployment

- [ ] Update backend CORS settings with frontend URL
  - [ ] Go to Render dashboard
  - [ ] Update `FRONTEND_URL` environment variable
  - [ ] Update `CORS_ORIGIN` environment variable
  - [ ] Redeploy or manually trigger rebuild

- [ ] Test the complete flow
  - [ ] Open frontend in browser
  - [ ] Submit test email
  - [ ] Check email inbox
  - [ ] Verify email in MongoDB Atlas

- [ ] Set up uptime monitoring (optional)
  - [ ] Use UptimeRobot to ping health endpoint
  - [ ] Check "Keep Render Awake" section in DEPLOYMENT.md

---

## Useful Links

- **Render Dashboard**: https://dashboard.render.com
- **Vercel Dashboard**: https://vercel.com/dashboard
- **MongoDB Atlas**: https://cloud.mongodb.com
- **GitHub**: https://github.com

---

## Common Issues

| Issue                               | Solution                                              |
| ----------------------------------- | ----------------------------------------------------- |
| CORS errors in browser              | Update `CORS_ORIGIN` in backend env vars and redeploy |
| Email not sending                   | Verify `EMAIL_USER` and `EMAIL_PASSWORD` are correct  |
| MongoDB connection error            | Check connection string and IP whitelist in Atlas     |
| App showing old code                | Clear browser cache and Vercel cache                  |
| Backend sleeping (Render free tier) | Set up UptimeRobot or upgrade plan                    |

---

## Quick Redeploy

If you make changes locally:

```bash
# Backend
cd backend
git add .
git commit -m "Update backend"
git push origin main
# Render will auto-deploy

# Frontend
cd frontend
git add .
git commit -m "Update frontend"
git push origin main
# Vercel will auto-deploy
```
