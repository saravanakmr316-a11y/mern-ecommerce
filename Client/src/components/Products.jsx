import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { Button, Card, CardContent, CardActions, Typography, Grid, TextField, Box } from '@mui/material';
import axios from 'axios';

function Products() {
  const { user, handleDelete: deleteFromContext } = useContext(AuthContext);
  const { handleAddToCart } = useContext(CartContext);

  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`https://mern-ecommerce-api-vert.vercel.app/api/products?search=${searchQuery}`);
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, [searchQuery]); // runs when user or searchQuery changes

  const handleDelete = async (id) => {
    await deleteFromContext(id);
    setProducts(prev => prev.filter(p => p._id !== id));
  };

  const handleSearch = (e) => setSearchQuery(e.target.value);
  console.log("user:", user);
  console.log("ROLE:", user?.role);
  return (
    <>
      <Box sx={{ mt: 15, ml: 3 }}>
        <TextField placeholder="Search Products" value={searchQuery} onChange={handleSearch} autoComplete="off" />
      </Box>
      <Box sx={{ mt: 2, ml: 3,mb:3 }}>
        <Grid container spacing={3} alignItems="stretch">
          {products.length === 0 && <p>No products found</p>}
          {products.map(product => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product._id} sx={{display:"flex"}}>
              <Box display="flex" justifyContent="flex-start">
                <Card sx={{
                  display: "flex",
                  flexDirection: "row",
                  height: 200,
                  width: "100%",
                  flex:1,
                  transition: "0.3s",
                  "&:hover": {
                    boxShadow: 6,
                  },
                }}>
                  {product.image && (

                    <Box
                      sx={{
                        height: "100%",
                        width: 150,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "#fff",
                        p: 1
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.productname}
                        style={{
                          maxHeight: "100%",
                          maxWidth: "100%",
                          objectFit: "contain"
                        }}
                      />
                    </Box>
                  )}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      flex: 1
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6">{product.productname}</Typography>
                      <Typography>Color: {product.color}</Typography>
                      <Typography>Size: {product.size}inch</Typography>
                      <Typography variant="h6">₹{product.price}</Typography>
                    </CardContent>
                    <CardActions sx={{ justifyContent: "flex-end", p: 1 }}>
                      <Button onClick={() => handleAddToCart(product)}>Add to Cart</Button>
                      {user?.role === "admin" && (
                        <Button color="error" onClick={() => handleDelete(product._id)}>Delete</Button>
                      )}
                    </CardActions>
                  </Box>
                </Card>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}

export default Products;