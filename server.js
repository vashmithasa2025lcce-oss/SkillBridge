import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import User from "./models/User.js";
import { protect } from "./middleware/authMiddleware.js";

import profileRoutes from "./routes/profileRoutes.js";
import skillRoutes from "./routes/skillRoutes.js";


dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to SkillBridge API!"
  });
});

// Authentication routes


// Get logged-in user profile
app.get("/api/auth/me", protect, async (req, res) => {
  res.json({
    user: req.user
  });
});

app.use("/api/auth", authRoutes);

app.use("/api/profile", profileRoutes);

app.use("/api/skills", skillRoutes);

// Start server after database connects
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`SkillBridge server running on port ${PORT}`);
  });
};

startServer();