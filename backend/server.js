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
    origin: (process.env.CLIENT_URL || "http://localhost:5173")
      .trim()
      .replace(/\/+$/, ""),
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

// Routes
app.use("/api/submissions", submissionRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/shahid", shahidRoutes);

// Connect to MongoDB
const dbReady = connectDB();

// Wait for the database before handling requests
app.use(async (req, res, next) => {
  try {
    await dbReady;
    next();
  } catch (error) {
    next(error);
  }
});

// Run locally only
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 4000;

  dbReady.then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  }).catch(console.error);
}

// Export Express app for Vercel
export default app;