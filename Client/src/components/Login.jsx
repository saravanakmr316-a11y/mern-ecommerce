import axios from 'axios'
import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

function Login() {
  const [username, setUsername] = useState()
  const [password, setPassword] = useState()
  axios.defaults.withCredentials = true;
  const navigate = useNavigate()
  const { login } = useContext(AuthContext)
  const handleSubmit = async (e) => {

    e.preventDefault();
    try {
      const res = await axios.post(
        "https://mern-ecommerce-api-1.vercel.app/auth/login",
        { username, password }
      );

      localStorage.setItem("token", res.data.token);
      login({
        username: res.data.username,
        // role:res.data.role
      });
      navigate('/dashboard')
      alert("Login successful");
    } catch (err) {
      console.error("LOGIN ERROR:", err);
      alert(err.response?.data?.message || "Login failed");
    }
  }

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
        <Typography variant='h4'>Login</Typography>
        <TextField variant='outlined'
          label='Username'
          name='username'

          onChange={(e) => setUsername(e.target.value)}

        ></TextField>
        <TextField variant='outlined'
          label='Password'
          type='password'
          name='password'

          onChange={(e) => setPassword(e.target.value)}
        ></TextField>
        <Button variant='contained' type='submit'>Login</Button>
        <Link to='/register' underline="hover">Register</Link>
      </Box>
    </Box>
  )
}
export default Login
