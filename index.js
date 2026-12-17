import "dotenv/config";
import express from "express";
import cors from "cors";
import multer from "multer";
import pdf from "pdf-parse/lib/pdf-parse.js";
import mongoose from "mongoose";
import Analysis from "./models/Analysis.js";
import { analyzeResume } from "./services/analyzer.js";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype !== "application/pdf") return cb(new Error("Please upload a PDF file."));
    cb(null, true);
  }
});

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "AI Resume Coach API" }));

app.post("/api/analyze", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Please attach a PDF resume." });
    const parsedPdf = await pdf(req.file.buffer);
    const resumeText = parsedPdf.text?.trim();
    if (!resumeText || resumeText.length < 80) {
      return res.status(400).json({ message: "Could not read enough text. Please use a text-based PDF, not a scanned image." });
    }

    const targetRole = String(req.body.targetRole || "").slice(0, 120);
    const jobDescription = String(req.body.jobDescription || "").slice(0, 8000);
    const result = await analyzeResume({ resumeText, jobDescription, targetRole });

    if (mongoose.connection.readyState === 1) {
      await Analysis.create({ fileName: req.file.originalname, targetRole, jobDescription, result });
    }
    res.json({ result, saved: mongoose.connection.readyState === 1 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || "Analysis failed. Please try again." });
  }
});

app.get("/api/history", async (_req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: "MongoDB is not connected." });
  }
  const items = await Analysis.find().sort({ createdAt: -1 }).limit(10).select("-jobDescription");
  res.json({ items });
});

app.use((error, _req, res, _next) => {
  res.status(400).json({ message: error.message || "Invalid request." });
});

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection failed:", err.message));
}

app.listen(port, () => console.log(`API running on http://localhost:${port}`));