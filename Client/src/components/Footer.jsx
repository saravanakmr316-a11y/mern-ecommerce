import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import PaymentIcon from "@mui/icons-material/Payment";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#111",
        color: "#fff",
        pt: 6,
        pb: 3,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>

          {/* Company */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              GoKart Shopping
            </Typography>
            <Typography variant="body2">
              Your trusted online store for fashion, electronics and more.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Quick Links
            </Typography>
            <Link href="/" color="inherit" display="block">Home</Link>
            <Link href="/shop" color="inherit" display="block">Shop</Link>
            <Link href="/about" color="inherit" display="block">About Us</Link>
            <Link href="/contact" color="inherit" display="block">Contact</Link>
          </Grid>

          {/* Customer Service */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Customer Service
            </Typography>
            <Link href="/faq" color="inherit" display="block">FAQ</Link>
            <Link href="/returns" color="inherit" display="block">Returns</Link>
            <Link href="/shipping" color="inherit" display="block">Shipping</Link>
            <Link href="/privacy" color="inherit" display="block">Privacy Policy</Link>
          </Grid>

          {/* Newsletter */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Subscribe
            </Typography>
            <TextField
              variant="filled"
              size="small"
              placeholder="Your Email"
              fullWidth
              sx={{ backgroundColor: "#fff", borderRadius: 1}}
            />
            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 1, backgroundColor: "#ff3c00" }}
            >
              Subscribe
            </Button>

            <Box mt={2}>
              <IconButton color="inherit">
                <FacebookIcon />
              </IconButton>
              <IconButton color="inherit">
                <InstagramIcon />
              </IconButton>
              <IconButton color="inherit">
                <TwitterIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom */}
        <Box mt={4} textAlign="center" borderTop="1px solid #333" pt={2}>
          <PaymentIcon />
          <Typography variant="body2" mt={1}>
            © {new Date().getFullYear()} GoKart Shopping. All Rights Reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}