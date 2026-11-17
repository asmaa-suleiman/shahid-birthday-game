import shahidRoutes from "./routes/shahidRoutes.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import submissionRoutes from "./routes/submissionRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(express.json({ limit: "100kb" }));

// Test route
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Shahid's birthday backend is working! 🎂",
  });
});

// Submission routes
app.use("/api/submissions", submissionRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/shahid", shahidRoutes);
// Start server
const PORT = process.env.PORT || 4000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
