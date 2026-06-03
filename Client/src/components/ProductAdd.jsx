import React, { useState } from "react";
import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import axios from "axios";
import Typography from "@mui/material/Typography";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

const ProductAdd = () => {
  const [formData, setFormData] = useState({
    productname: "",
    color: "",
    size: "",
    price: "",
    image: null,
  });
  const [fileKey, setFileKey] = useState(Date.now());
  // const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFormData({ ...formData, image: e.target.files[0] });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.image) {
      alert("Please select an image");
      return;
    }

    try {
      const data = new FormData();
      data.append("productname", formData.productname);
      data.append("color", formData.color);
      data.append("size", formData.size);
      data.append("price", formData.price);
      data.append("image", formData.image);

      const response = await axios.post(
        "https://mern-ecommerce-api-vert.vercel.app/api/products",
        data
      );


      if (response) {
        alert("Product uploaded successfully");

        setFormData({
          productname: "",
          color: "",
          size: "",
          price: "",
          image: null,
        });
        setFileKey(Date.now());
        // setActivetab(1)
      }

    } catch (err) {
      console.error("Upload error:", err.response || err.message);
      // alert("Failed to upload product");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f5f5f5"
      }}
    >
      <Box
        component="form"
        sx={{
          width: "100%",
          maxWidth: "500px",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          p: 3,
          bgcolor: "white",
          borderRadius: 2,
          boxShadow: 3,
        }}
        // noValidate
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <Typography variant="h4">Add Product</Typography>
        <TextField
          label="Product Name"
          name="productname"
          variant="outlined"
          value={formData.productname}
          onChange={handleChange}
          required
        />
        <TextField
          label="Color"
          name="color"
          variant="outlined"
          value={formData.color}
          onChange={handleChange}
          required
        />
        <TextField
          label="Size"
          name="size"
          variant="outlined"
          value={formData.size}
          onChange={handleChange}
          required
        />
        <TextField
          label="Price"
          name="price"
          variant="outlined"
          type="number"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <Button
          component="label"
          variant="contained"
          startIcon={<CloudUploadIcon />}
        >
          Upload Image
          <VisuallyHiddenInput
            key={fileKey}
            type="file"
            name="image"
            accept="image/*"
            onChange={handleFileChange}
          />
        </Button>
        {formData.image && (
          <Typography variant="body2">
            Selected: {formData.image.name}
          </Typography>
        )}
        <Button variant="contained"
          onClick={handleSubmit}>
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default ProductAdd;
