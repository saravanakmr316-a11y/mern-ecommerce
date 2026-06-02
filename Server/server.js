const jwt = require("jsonwebtoken");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose"); 
const authRoutes = require('./routes/authRoutes');
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = 5000;
const JWT_SECRET = "mySuperSecretKey123"; 
// app.set("JWT_SECRET", JWT_SECRET);

app.use(cors(
  {
  origin: 'https://mern-ecommerce-kohl-omega.vercel.app',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
  }
));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/products", productRoutes);
app.use("/auth", authRoutes);
mongoose.connect("mongodb://saravanakmr316_db_user:QangDijKBeFIYMxs@ac-p1q4eam-shard-00-00.5kg0929.mongodb.net:27017,ac-p1q4eam-shard-00-01.5kg0929.mongodb.net:27017,ac-p1q4eam-shard-00-02.5kg0929.mongodb.net:27017/users?ssl=true&replicaSet=atlas-10m51e-shard-0&authSource=admin&appName=Ecommerce",
                {useNewUrlParser: true,
                  useUnifiedTopology: true})
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));



const HARDCODED_USERNAME = "admin";
const HARDCODED_PASSWORD = "1234";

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
app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
