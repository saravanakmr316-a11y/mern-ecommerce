import { Box, Button, TextField, Typography } from '@mui/material'
import React from 'react'

function Contact() {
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
          maxWidth: "1000px",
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
        // onSubmit={handleSubmit}
      >
        <Typography variant='h4'>Contact Gokart Shopping</Typography>
        <TextField label='Email Address' type='email'></TextField>
        <TextField label='Subject' type='text'></TextField>
        <TextField
          id="outlined-multiline-static"
          label="Comment"
          multiline
          rows={4}
          placeholder='Enter Message'
        />
        <Box sx={{width:"100px"}}>
        <Button variant='contained' type='submit'>Submit</Button>
        </Box>
        
      </Box>
      </Box>
  )
}

export default Contact
