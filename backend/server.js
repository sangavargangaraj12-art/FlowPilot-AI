
import connectDB from "./config/db.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import workflowRoutes from "./routes/workflowRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/workflows", workflowRoutes);

// Welcome API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to FlowPilot AI Backend!",
    status: "Server is running",
  });
});

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "FlowPilot AI Backend",
    status: "Healthy",
    timestamp: new Date(),
  });
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB before starting server
await connectDB();

app.listen(PORT, () => {
  console.log(`FlowPilot AI Backend running on port ${PORT}`);
});
