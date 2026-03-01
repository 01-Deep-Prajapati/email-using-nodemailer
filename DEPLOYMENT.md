# Deployment Guide - NodeMailer

This guide will help you deploy your NodeMailer application to Vercel (frontend) and Render (backend).

## Prerequisites

- GitHub account
- MongoDB Atlas account (or local MongoDB)
- Gmail account with App Password (or other email service)

---

## Backend Deployment (Render)

### Step 1: Prepare MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up or log in
3. Create a new cluster (free tier available)
4. Click "Connect" and get your connection string
5. Replace `<username>` and `<password>` with your database credentials
6. Example: `mongodb+srv://user:password@cluster0.abc123.mongodb.net/emaildb?retryWrites=true&w=majority`

### Step 2: Push Backend to GitHub

```bash
cd backend
git init
git add .
git commit -m "Initial backend commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nodemailer-backend.git
git push -u origin main
```

### Step 3: Deploy to Render

1. Go to https://render.com and sign up
2. Click "New +" → "Web Service"
3. Connect your GitHub account and select `nodemailer-backend` repository
4. Configure:
   - **Name**: nodemailer-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add Environment Variables:
   - `NODE_ENV`: `production`
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `DB_NAME`: `emaildb`
   - `EMAIL_USER`: Your email address
   - `EMAIL_PASSWORD`: Your Gmail App Password or email service password
   - `PORT`: Leave blank (Render will set this automatically)
   - `FRONTEND_URL`: Your Vercel frontend URL (add this after deploying frontend)
   - `CORS_ORIGIN`: Your Vercel frontend URL

6. Click "Create Web Service" and wait for deployment
7. Once deployed, copy the URL (e.g., `https://nodemailer-backend.onrender.com`)
8. Save this URL - you'll need it for the frontend

---

## Frontend Deployment (Vercel)

### Step 1: Create .env.local for Vercel

In your frontend directory, create `.env.local`:

```env
VITE_API_URL=https://your-backend-url.onrender.com
```

### Step 2: Push Frontend to GitHub

```bash
cd frontend
git init
git add .
git commit -m "Initial frontend commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nodemailer-frontend.git
git push -u origin main
```

### Step 3: Deploy to Vercel

1. Go to https://vercel.com and sign up
2. Click "Add New..." → "Project"
3. Import your GitHub `nodemailer-frontend` repository
4. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Add Environment Variable:
   - `VITE_API_URL`: Your Render backend URL (e.g., `https://nodemailer-backend.onrender.com`)
6. Click "Deploy" and wait for completion
7. Once deployed, your frontend URL will be displayed (e.g., `https://nodemailer.vercel.app`)

---

## Update Backend CORS for Production

After you have both URLs:

1. Go back to Render dashboard
2. Edit the backend service
3. Update environment variables:
   - `FRONTEND_URL`: Your Vercel frontend URL
   - `CORS_ORIGIN`: Your Vercel frontend URL (same as above)
4. Redeploy by pushing a new commit or manually triggering a redeploy

---

## Testing the Deployment

1. Open your Vercel frontend URL in browser
2. Enter an email address and submit
3. Check your email for the welcome message
4. Verify the email is stored in MongoDB Atlas

---

## Troubleshooting

### Email Not Sending

- Verify Gmail App Password is correct
- Check spam folder
- For Gmail, ensure 2FA is enabled and App Password is generated from https://myaccount.google.com/apppasswords

### CORS Errors

- Ensure `FRONTEND_URL` and `CORS_ORIGIN` are correctly set to your Vercel URL
- Redeploy backend after updating these variables

### MongoDB Connection Error

- Verify MongoDB Atlas connection string
- Check IP whitelist in MongoDB Atlas (allow all IPs for now: 0.0.0.0/0)
- Ensure database credentials are correct

### Application Running but No Response

- Check Render logs in dashboard
- Ensure PORT is not hardcoded in server.js (use `process.env.PORT`)
- Verify all required environment variables are set

---

## Keeping Render Awake

Render's free tier puts services to sleep after 15 minutes of inactivity. To keep your backend warm:

**Option 1:** Upgrade to paid plan
**Option 2:** Use an uptime monitor service:

- https://uptimerobot.com/
- https://statuspages.io/
- Set to ping `https://your-backend.onrender.com/api/health` every 5-10 minutes

---

## Monitoring and Logs

### View Backend Logs:

1. Go to your service on Render dashboard
2. Click "Logs" tab to view real-time logs

### View Frontend Logs:

1. Go to your project on Vercel dashboard
2. Click "Functions" or "Deployments" to see build logs

---

## Future Updates

To update your deployed applications:

1. Make changes locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your commit message"
   git push origin main
   ```
3. Render and Vercel will automatically redeploy (if auto-deploy is enabled)

---

## Costs

- **Render Free Plan**: ✓ Included
- **Vercel Free Plan**: ✓ Included (300GB bandwidth/month)
- **MongoDB Atlas Free Plan**: ✓ Included (512MB storage, shared clusters)

---

Good luck with your deployment! 🚀
