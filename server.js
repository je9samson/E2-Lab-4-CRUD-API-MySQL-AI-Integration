import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import moodRoutes from "./routes/moods.js";

// Load environment variables from .env file
dotenv.config();

const app = express();

// Middleware
app.use(cors()); // Allows your Vue app (port 5173) to talk to this server
app.use(express.json()); // Allows the server to read JSON data sent from the frontend

// Routes
// Note: This makes your endpoint: http://localhost:3000/api/moods
app.use("/api/moods", moodRoutes);

// Root route for testing
app.get("/", (req, res) => {
  res.send("Mental Health API is running...");
});

// Port Logic: Use the .env variable, or default to 3000 if it's undefined
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server is live!`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`🛠️ API Endpoint: http://localhost:${PORT}/api/moods`);
});