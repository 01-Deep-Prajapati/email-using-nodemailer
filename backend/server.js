import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { MongoClient } from "mongodb";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || [
    "http://localhost:5173",
    "http://localhost:3000",
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"],
};

if (process.env.NODE_ENV === "production") {
  // In production, allow requests from the Vercel frontend
  corsOptions.origin = process.env.FRONTEND_URL || corsOptions.origin;
}

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.DB_NAME || "emaildb";
const COLLECTION_NAME = "subscribers";

let db;
let mongoClient;

// Initialize MongoDB connection
async function connectMongo() {
  try {
    mongoClient = new MongoClient(MONGODB_URI);
    await mongoClient.connect();
    db = mongoClient.db(DB_NAME);

    // Create collection if it doesn't exist
    const collections = await db.listCollections().toArray();
    if (!collections.find((c) => c.name === COLLECTION_NAME)) {
      await db.createCollection(COLLECTION_NAME);
    }

    console.log("✓ Connected to MongoDB");
  } catch (error) {
    console.error("✗ MongoDB connection error:", error.message);
    process.exit(1);
  }
}

// Setup Nodemailer transporter
// Using Gmail as example - update with your email provider
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "your-email@gmail.com",
    pass: process.env.EMAIL_PASSWORD || "your-app-password",
  },
});

// Email template
function getEmailTemplate(email) {
  return {
    subject: "Welcome to Our Newsletter!",
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
              background-color: #f9f9f9;
              border-radius: 8px;
            }
            .header {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 20px;
              text-align: center;
              border-radius: 8px 8px 0 0;
            }
            .content {
              background-color: white;
              padding: 30px;
              border-radius: 0 0 8px 8px;
            }
            .footer {
              text-align: center;
              color: #666;
              font-size: 12px;
              margin-top: 20px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome!</h1>
            </div>
            <div class="content">
              <p>Hello,</p>
              <p>Thank you for subscribing to our newsletter!</p>
              <p>We're excited to have you on board. You'll now receive our latest updates, news, and exclusive content directly to your inbox.</p>
              <p style="margin-top: 30px;">
                <strong>Email:</strong> ${email}
              </p>
              <p>If you have any questions or need any assistance, feel free to reach out.</p>
              <p>Best regards,<br><strong>The Newsletter Team</strong></p>
            </div>
            <div class="footer">
              <p>© 2026 NodeMailer. All rights reserved.</p>
              <p>This is an automated email. Please do not reply directly to this message.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  };
}

// API endpoint to subscribe and send email
app.post("/api/subscribe", async (req, res) => {
  try {
    const { email } = req.body;

    // Validate email
    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      return res.status(400).json({ message: "Invalid email address" });
    }

    // Check if email already exists
    const existing = await db.collection(COLLECTION_NAME).findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already subscribed" });
    }

    // Save email to MongoDB
    const result = await db.collection(COLLECTION_NAME).insertOne({
      email,
      subscribedAt: new Date(),
      status: "active",
    });

    // Send email
    const emailTemplate = getEmailTemplate(email);
    await transporter.sendMail({
      from: process.env.EMAIL_USER || "your-email@gmail.com",
      to: email,
      subject: emailTemplate.subject,
      html: emailTemplate.html,
    });

    console.log(`✓ Email sent to: ${email}`);

    res.status(201).json({
      message: "Successfully subscribed and email sent",
      id: result.insertedId,
    });
  } catch (error) {
    console.error("✗ Error:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running" });
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({ message: "NodeMailer Backend API", version: "1.0.0" });
});

// Start server
async function start() {
  try {
    await connectMongo();

    app.listen(PORT, "0.0.0.0", () => {
      const env = process.env.NODE_ENV || "development";
      console.log(`✓ Server running on port ${PORT} (${env})`);
      if (env === "development") {
        console.log(`✓ API available at http://localhost:${PORT}`);
        console.log(`✓ Frontend available at http://localhost:5173`);
      }
    });
  } catch (error) {
    console.error("✗ Failed to start server:", error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("\nShutting down gracefully...");
  if (mongoClient) await mongoClient.close();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log("SIGTERM received, shutting down gracefully...");
  if (mongoClient) await mongoClient.close();
  process.exit(0);
});

start();
