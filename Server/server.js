const jwt = require("jsonwebtoken");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose"); 
const authRoutes = require('./routes/authRoutes');
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "mySuperSecretKey123"; 

// ✅ FIX #1: Move CORS to the very top (BEFORE all routes)
const corsOptions = {
  origin: 'https://mern-ecommerce-kohl-omega.vercel.app',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// ✅ FIX #2: Add explicit preflight handler
app.options('*', cors(corsOptions));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ FIX #3: Health check route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is running!" });
});

// ✅ FIX #4: MongoDB Connection with better error handling
mongoose.connect(process.env.MONGODB_URI || "mongodb://saravanakmr316_db_user:QangDijKBeFIYMxs@ac-p1q4eam-shard-00-00.5kg0929.mongodb.net:27017,ac-p1q4eam-shard-00-01.5kg0929.mongodb.net:27017,ac-p1q4eam-shard-00-02.5kg0929.mongodb.net:27017/users?ssl=true&replicaSet=atlas-10m51e-shard-0&authSource=admin&appName=Ecommerce",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(err => console.error("❌ MongoDB connection error:", err.message));

// ============ ROUTES ============

// Admin Login Route
app.post("/admin/login", (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ 
        success: false,
        message: "Username and password are required" 
      });
    }

    const HARDCODED_USERNAME = "admin";
    const HARDCODED_PASSWORD = "1234";

    if (username.toLowerCase() === HARDCODED_USERNAME && password === HARDCODED_PASSWORD) {
      const token = jwt.sign(
        { username: HARDCODED_USERNAME, role: "admin" },
        JWT_SECRET,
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
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during login"
    });
  }
});

// ✅ FIX #5: Routes MUST be defined after CORS
// User Auth Routes (register, login, etc.)
app.use("/auth", authRoutes);

// Product Routes
app.use("/api/products", productRoutes);

// ✅ FIX #6: 404 Handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false,
    message: "Route not found",
    path: req.path,
    method: req.method
  });
});

// ✅ FIX #7: Global Error Handler
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error"
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API URL: http://localhost:${PORT}`);
  console.log(`🔐 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
