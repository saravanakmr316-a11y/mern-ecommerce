import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Grid,
  Box,
} from "@mui/material";
import Checkout from '../components/Checkout'
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Addtocart() {

  const { cartItems, handleRemoveFromCart } = useContext(CartContext);
  const totalPrice = cartItems?.reduce((total, item) => total + item.price, 0) || 0;
  const [show, setShow] = useState(false)
  const [showbutton, setShowbutton] = useState(true)
  return (
    <Box sx={{ mt: 13, ml: 2 }}>
      <Typography variant="h4" gutterBottom>
        Shopping Cart
      </Typography>

      {cartItems.length === 0 ? (
        <Typography variant="body1">Your cart is empty.</Typography>
      ) : (
        <>
          <Grid container spacing={2}>
            {cartItems.map((item, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card>
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.productname}
                      style={{ width: "100%", height: "150px", objectFit: "cover" }}
                    />
                  )}
                  <CardContent>
                    <Typography variant="h6">{item.productname}</Typography>
                    <Typography>Color: {item.color}</Typography>
                    <Typography>Size: {item.size} inch</Typography>
                    <Typography variant="h6">₹{item.price}</Typography>
                  </CardContent>
                  <CardActions>
                    <Button
                      variant="outlined"
                      size="small"
                      color="error"
                      onClick={() => handleRemoveFromCart(index)}
                    >
                      Remove
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Typography variant="h5" style={{ marginTop: "20px" }}>
            Total: ₹{totalPrice}
          </Typography>
          {showbutton && (<Button variant='contained' onClick={() => {
            setShow(true)
            setShowbutton(false)
          }}>Proceed to CheckOut</Button>)}
          {show && <Checkout />}
        </>
      )}
    </Box>
  );
}

export default Addtocart;
