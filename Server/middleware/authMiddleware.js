const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
  
    const authHeader = req.headers.authorization;

    
    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    
    const token = authHeader.split(" ")[1];


    const decoded = jwt.verify(token, "mySuperSecretKey123");

  
    req.user = decoded;

    next();
  } catch (err) {
    console.error("AUTH ERROR:", err);
    return res.status(403).json({ message: "Invalid token" });
  }
};

module.exports = verifyToken;