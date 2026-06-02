const express = require("express");
const multer = require("multer");
const Product = require("../models/Product");
const router = express.Router();
const product = require("../models/Product");
const storage = multer.memoryStorage();
const upload = multer({ storage });
const verifyToken = require("../middleware/authMiddleware");
const mongose = require("mongoose");
router.post("/", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Image is required" });

    const { productname, price, color, size } = req.body;

    const product = new Product({
      productname,
      price: Number(price),
      color,
      size,
      image: {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      },
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: "Product uploaded successfully",
      product,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.get("/", async (req, res) => {
  let query={}
  const Sdata=req.query.search;
  
  if(Sdata)
  {
    query={
        productname:{$regex: Sdata,$options: "i"}      
    };
  }
  try {
    const products = await Product.find(query);

    const formattedProducts = products.map((p) => ({
      _id: p._id,
      productname: p.productname,
      price: p.price,
      color: p.color,
      size: p.size,
      image: p.image?.data
        ? `data:${p.image.contentType};base64,${p.image.data.toString("base64")}`
        : null,
    }));

    res.json(formattedProducts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


router.delete("/:id", verifyToken, async (req, res) => {
  try {
    if (req.user.role.toLowerCase() !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }
    
    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Deleted successfully"
    });
  } catch (err) {
    console.error("Delete Error:",err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
