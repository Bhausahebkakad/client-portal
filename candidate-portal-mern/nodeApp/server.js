const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { MongoClient } = require("mongodb");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// --- Ensure uploads folders exist ---
const UPLOADS_FOLDER = path.join(__dirname, "uploads");
const VIDEO_FOLDER = path.join(UPLOADS_FOLDER, "videos");
fs.mkdirSync(UPLOADS_FOLDER, { recursive: true });
fs.mkdirSync(VIDEO_FOLDER, { recursive: true });

// --- MongoDB setup ---
const uri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME || "clientdb";
const client = new MongoClient(uri);
let db;
async function connectDB() {
  try {
    await client.connect();
    db = client.db(dbName);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
}

// --- Multer setup ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_FOLDER),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

const videoStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, VIDEO_FOLDER),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const uploadVideo = multer({ storage: videoStorage });

// --- POST API for candidate info + resume ---
app.post("/add", upload.single("resume"), async (req, res) => {
  try {
    const { firstName, lastName, position, currentPosition, experience } = req.body;
    if (!firstName || !lastName || !position || !currentPosition || !experience || !req.file) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const usersCollection = db.collection("users");
    const result = await usersCollection.insertOne({
      firstName,
      lastName,
      position,
      currentPosition,
      experience: Number(experience),
      resumePath: req.file.path,
    });

    res.status(201).json({ message: "User added successfully!", data: result });
  } catch (error) {
    console.error("Error adding user:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});

// --- POST API for video upload ---
app.post("/upload-video", uploadVideo.single("video"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Video file is required!" });

    const videosCollection = db.collection("videos");
    const result = await videosCollection.insertOne({
      videoPath: req.file.path,
      uploadedAt: new Date(),
    });

    res.status(201).json({ message: "Video uploaded successfully!", data: result });
  } catch (error) {
    console.error("Error uploading video:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});

// --- Serve uploaded files ---
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// --- Start Server ---
const port = process.env.PORT || 3000;
app.listen(port, async () => {
  await connectDB();
  console.log(`🚀 Server running on port ${port}`);
});
