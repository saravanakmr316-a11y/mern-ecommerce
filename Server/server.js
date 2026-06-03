const jwt = require("jsonwebtoken");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = "mySuperSecretKey123";

const HARDCODED_USERNAME = "admin";
const HARDCODED_PASSWORD = "1234";

// CORS
const corsOptions = {
  origin: ["https://mern-ecommerce-kohl-omega.vercel.app"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));

// REMOVE THIS LINE
// app.options('*', cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running!"
  });
});

// MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://saravanakmr316_db_user:QangDijKBeFIYMxs@ecommerce.5kg0929.mongodb.net/products_DB?retryWrites=true&w=majority&appName=Ecommerce"
    );

    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
};

connectDB();
app.use("/auth", authRoutes);
app.use("/api/products", productRoutes);

app.post("/admin/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Required username and password" });
  }

  if (
    username.toLowerCase() === HARDCODED_USERNAME &&
    password === HARDCODED_PASSWORD
  ) {
    const token = jwt.sign(
      { username: HARDCODED_USERNAME, role: "admin" },
      process.env.JWT_SECRET || "mySuperSecretKey123",
      { expiresIn: "1h" }
    );

    return res.json({
      success: true,
      message: "Login successful",
      token,
      username: HARDCODED_USERNAME,
      role: "admin"
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid username or password"
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: err.message
  });
});


// Local development only
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;