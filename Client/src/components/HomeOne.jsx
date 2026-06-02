import { Box, Typography, Button } from "@mui/material";

function Hero({setActivetab}) {
  
  return (
    <Box
      sx={{
        height: "70vh",
        backgroundImage:
          'url("https://images.unsplash.com/photo-1517336714731-489689fd1ca8")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mt:10
      }}
    >
      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
        }}
      />

      {/* Content */}
      <Box sx={{ position: "relative", textAlign: "center", color: "#fff" }}>
        <Typography variant="h3" fontWeight="bold">
          Upgrade Your Tech
        </Typography>

        <Typography variant="h6" sx={{ mt: 2 }}>
          Best deals on laptops & accessories
        </Typography>

        <Button
          variant="contained"
          sx={{ mt: 3, backgroundColor: "#ff9800" }}
          onClick={()=>setActivetab(1)}
        >
          Shop Now
        </Button>
      </Box>
    </Box>
  );
}

export default Hero;