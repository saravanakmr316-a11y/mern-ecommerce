const jwt = require("jsonwebtoken");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = "mySuperSecretKey123";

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
      "mongodb://saravanakmr316_db_user:QangDijKBeFIYMxs@ac-p1q4eam-shard-00-00.5kg0929.mongodb.net:27017,ac-p1q4eam-shard-00-01.5kg0929.mongodb.net:27017,ac-p1q4eam-shard-00-02.5kg0929.mongodb.net:27017/products_DB?ssl=true&replicaSet=atlas-10m51e-shard-0&authSource=admin&appName=Ecommerce"
    );

    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
};

connectDB();
app.use("/auth", authRoutes);
app.use("/api/products", productRoutes);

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