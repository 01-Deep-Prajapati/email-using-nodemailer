# NodeMailer - Email Subscription Application

A simple email subscription application with React frontend and Node.js/Express backend.

## Features

- ✨ Clean, modern email subscription form
- 📧 Send templated emails to subscribers
- 💾 Store subscriptions in MongoDB
- 🔐 Email validation and duplicate prevention
- 🎨 Beautiful UI with gradient design

## Project Structure

```
NodeMailer/
├── frontend/          # React + Vite application
│   ├── src/
│   │   ├── App.jsx   # Email subscription form
│   │   ├── App.css   # Styling
│   │   └── main.jsx
│   └── package.json
└── backend/           # Express + Node.js server
    ├── server.js      # Main server file
    ├── package.json
    └── .env.example   # Environment variables template
```

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Gmail account (or other email service)

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder (copy from `.env.example`):

```env
MONGODB_URI=mongodb://localhost:27017
DB_NAME=emaildb
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

**For Gmail:**

1. Enable 2-Factor Authentication on your Google Account
2. Create an App Password: https://myaccount.google.com/apppasswords
3. Use this app password in the `EMAIL_PASSWORD` field

**Start the backend:**

```bash
npm start
```

The server will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. Open http://localhost:5173 in your browser
2. Enter your email address
3. Click "Subscribe"
4. You'll receive a welcome email at your inbox
5. The email is stored in MongoDB

## API Endpoints

### POST /api/subscribe

Subscribe with an email address

**Request:**

```json
{
  "email": "user@example.com"
}
```

**Response (Success):**

```json
{
  "message": "Successfully subscribed and email sent",
  "id": "...")
}
```

**Response (Error):**

```json
{
  "message": "Error description"
}
```

### GET /api/health

Check if the server is running

## Email Template Customization

Edit the `getEmailTemplate()` function in `backend/server.js` to customize the email content, styling, and layout.

## Deployment

### Deploy Backend to Render

1. **Create a MongoDB Atlas database:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/dbname`

2. **Push backend to GitHub:**

   ```bash
   cd backend
   git init
   git add .
   git commit -m "Initial backend commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/nodemailer-backend.git
   git push -u origin main
   ```

3. **Deploy to Render:**
   - Go to https://render.com
   - Create a new Web Service
   - Connect your GitHub repository
   - Set the following environment variables:
     - `MONGODB_URI`: Your MongoDB Atlas connection string
     - `EMAIL_USER`: Your email address
     - `EMAIL_PASSWORD`: Your email password or app-specific password
     - `NODE_ENV`: production
   - Deploy and note the URL (e.g., `https://your-app-name.onrender.com`)

### Deploy Frontend to Vercel

1. **Push frontend to GitHub:**

   ```bash
   cd frontend
   git init
   git add .
   git commit -m "Initial frontend commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/nodemailer-frontend.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to https://vercel.com
   - Import your GitHub repository
   - Set the following environment variable:
     - `VITE_API_URL`: Your Render backend URL (e.g., `https://your-app-name.onrender.com`)
   - Build settings should auto-detect:
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Deploy

3. **Verify deployment:**
   - Frontend will be at: `https://your-project.vercel.app`
   - Update backend CORS settings if needed

## Troubleshooting

**Backend won't connect to MongoDB:**

- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- For MongoDB Atlas, use: `mongodb+srv://username:password@cluster.mongodb.net/dbname`

**Emails not sending:**

- Verify `EMAIL_USER` and `EMAIL_PASSWORD`
- For Gmail, ensure you're using an App Password, not your regular password
- Check firewall/antivirus blocking SMTP

**CORS errors:**

- Ensure the backend is running on port 5000
- Frontend is making requests to `http://localhost:5000`

## Alternative Email Services

You can use other SMTP services by modifying the transporter in `server.js`:

```javascript
// SendGrid
const transporter = nodemailer.createTransport({
  host: "smtp.sendgrid.net",
  port: 587,
  auth: {
    user: "apikey",
    pass: process.env.SENDGRID_API_KEY,
  },
});
```

## License

MIT
