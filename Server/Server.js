import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import cors from "cors";
import fs from "fs";
import path from "path";
import multer from "multer";
import mongoose from "mongoose";

import User from "./models/User.js";
import Course from "./models/Course.js";
import Enrollment from "./models/Enrollment.js";

const app = express();
app.use(cors());
app.use(express.json());

// ===== MongoDB Connection =====
mongoose.connect("mongodb://127.0.0.1:27017/farah", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("MongoDB Connected!"))
  .catch((err) => console.log("DB Error:", err));

// ===== JWT Secret =====
const JWT_SECRET = "Farah_secret_key";

// ===== Upload Directories =====
const uploadDir = path.resolve("uploads");
const imageDir = path.join(uploadDir, "images");
const videoDir = path.join(uploadDir, "videos");

[uploadDir, imageDir, videoDir].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});
// storgae in my pc
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "image") cb(null, imageDir);
    else if (file.fieldname === "video") cb(null, videoDir);
    else cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });


// REGISTER
app.post("/register", async (req, res) => {
  try {
    const { name, email, password, repassword } = req.body;

    if (!name || !email || !password || !repassword)
      return res.status(400).json({ message: "All fields are required" });

    if (password !== repassword)
      return res.status(400).json({ message: "Passwords do not match" });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);

    await User.create({ name, email, password: hashed });

    res.json({ message: "Registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
});
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const ADMIN_EMAIL = "Farah@gmail.com";
    const ADMIN_PASSWORD = "1234";

    if (email === ADMIN_EMAIL) {
      if (password === ADMIN_PASSWORD) {
        const token = jwt.sign({
          email: ADMIN_EMAIL,
          role: "admin"
        }, JWT_SECRET, { expiresIn: "1h" });

        return res.json({
          message: "Admin login successful",
          name: "Admin",
          email: ADMIN_EMAIL,
          userId: "admin-fixed-id",
          role: "admin",
          token,
        });
      } else {
        return res.status(400).json({ message: "Invalid admin credentials" });
      }
    }

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({
      email: user.email,
      role: "user"
    }, JWT_SECRET, { expiresIn: "1h" });

    res.json({
      message: "Login successful",
      name: user.name,
      email: user.email,
      userId: user._id,
      role: "user",
      token,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
});

app.post("/make-admin", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOneAndUpdate(
      { email },
      { role: "admin" },
      { new: true }
    );

    if (!user)
      return res.status(404).json({ message: "User not found" });

    res.json({ message: "User is now admin", user });
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
});


// Get All Courses
app.get("/api/courses", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
});
app.get("/api/courses/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
});


// Add Course
app.post(
  "/api/courses/add",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { title, description, type, price, sale, youtubeLink } = req.body;

      if (!title || !description || !price || !type)
        return res.status(400).json({ message: "All required fields must be filled" });

      const imagePath = req.files?.image
        ? `http://localhost:5000/uploads/images/${req.files.image[0].filename}`
        : null;

      const videoPath = req.files?.video
        ? `http://localhost:5000/uploads/videos/${req.files.video[0].filename}`
        : null;

      const newCourse = await Course.create({
        title,
        description,
        type,
        price,
        sale,
        image: imagePath,
        video: videoPath,
        youtubeLink: youtubeLink || null,
      });

      res.status(201).json({
        message: "Course added successfully!",
        course: newCourse,
      });
    } catch (err) {
      res.status(500).json({ message: "Server error", err });
    }
  }
);

app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find().select("name email createdAt");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
});


app.post("/api/enroll", async (req, res) => {
  try {
    const { userId, courseId } = req.body;

    if (!userId || !courseId)
      return res.status(400).json({ message: "userId & courseId required" });

    const already = await Enrollment.findOne({ userId, courseId });
    if (already)
      return res.status(400).json({ message: "Already enrolled" });

    const enroll = await Enrollment.create({ userId, courseId });

    res.json({
      message: "User enrolled successfully!",
      enroll,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
});


app.get("/api/enrollments", async (req, res) => {
  try {
    const data = await Enrollment.find()
      .populate("userId", "name email")
      .populate("courseId", "title")
      .sort({ date: -1 })
      .limit(20);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
});



app.use("/uploads", express.static(uploadDir));

app.listen(5000, () =>
  console.log("Server running on http://localhost:5000")
);
