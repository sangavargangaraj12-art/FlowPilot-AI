
import connectDB from "./config/db.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Welcome API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to FlowPilot AI Backend!",
        status: "Server is running"
    });
});

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        service: "FlowPilot AI Backend",
        status: "Healthy",
        timestamp: new Date()
    });
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
// Connect to MongoDB before starting the server
await connectDB();

// Start Express server
app.listen(PORT, () => {
    console.log(`FlowPilot AI Backend running on port ${PORT}`);
});
