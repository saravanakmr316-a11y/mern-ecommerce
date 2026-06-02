import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Checkout = () => {
  const [checkout, setCheckout] = useState(true)
  const { clearCart } = useContext(CartContext)
  const notify = () => toast.success("Order Placed Successfully!");

  return (
    <>
      {checkout && (<Box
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
          noValidate
          autoComplete="off"
        // onSubmit={handleSubmit}
        >
          <Typography variant='h4'>Checkout Products</Typography>
          <TextField
            label='Name'
            variant='outlined'
          ></TextField>

          <TextField
            label='PhoneNumber'
            type='Number'
            variant='outlined'
          ></TextField>

          <TextField
            label='Address'
            variant='outlined'
          ></TextField>

          <TextField
            type='number'
            label='DebitCard'
            variant='outlined'
          ></TextField>

          <Button variant='contained' onClick={() => {
            // setCheckout(false)
            // alert("order placed successfully")
            clearCart()
            notify()
            setTimeout(() => {
              setCheckout(false)
            }, 1000)
          }}>Checkout</Button>
        </Box>
      </Box>
      )}
      {/* <ToastContainer position="bottom-left" autoClose={3000} /> */}

    </>
  )
}

export default Checkout
