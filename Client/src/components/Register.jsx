import { Box, Button, TextField, Typography } from '@mui/material'
// import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import { Link } from 'react-router-dom';

function Register() {
  const [username, setUsername] = useState();
  const [password, setPassword] = useState();
  axios.defaults.withCredentials = true;
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "https://mern-ecommerce-api-1.vercel.app/auth/register",
        {
          username,
          password
        }
      );

      alert(res.data.message);
      navigate('/')
    } catch (err) {
      console.error("REGISTER ERROR:", err);
      alert(err.response?.data?.message || "Registration failed");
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
        <Typography variant='h4'>Register</Typography>
        <TextField variant='outlined'
          label='username'
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        ></TextField>
        <TextField variant='outlined'
          label='password'
          value={password}
          type='password'
          onChange={(e) => setPassword(e.target.value)}
        ></TextField>
        <Button variant='contained' type='submit'>Register</Button>
        <Link to='/'>Already have an account</Link>
      </Box>
    </Box>
  )
}

export default Register
