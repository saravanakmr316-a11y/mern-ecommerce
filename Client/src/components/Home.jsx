import React from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import styles from "../components/Stylestext.module.css";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Box
} from "@mui/material";

import freedelivery from "../images/Gemini_Generated_Image_gfj1w9gfj1w9gfj1.png";
// import bgImage from "../images/HeroImg.png";
function Home({ setActivetab }) {

  // const [isAdmin, setIsAdmin] = useState(false);
  const { user } = useContext(AuthContext);

  return (

    <Box
      sx={{
        backgroundImage: `linear-gradient(#530fff, rgba(255, 255, 255, 0)),
      url("https://images.unsplash.com/photo-1517336714731-489689fd1ca8"),
      linear-gradient(#0f0231, #ff3c00)
    `,
        backgroundPosition: ' 0 0, 50% 0, 0 0',
        backgroundRepeat: 'repeat, no-repeat, repeat',
        backgroundSize: 'auto, 800px, auto',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: '120px',
        paddingBottom: '120px',
        display: 'flex',
        minHeight: '100vh',
        // position:'fixed'
      }}
    >
      {/* </Box> */}
      {user && user.role !== 'Admin' && (<Typography variant='h6'> Hello,{user?.username}</Typography>)}

      <Typography variant="h5" className={styles.gradientText} style={{ marginBottom: "20px" }} sx={{ textAlign: { xs: 'center' } }}>
        Laptop and Phone Collections
      </Typography>
      <Box className='FullContainer' sx={{ mb: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', height: { xs: '200px', md: '400px' }, width: { xs: '250px', md: '600px', sm: '600px' } }}>
        <img src={bgImage} alt="laptop" style={{ width: '100%', height: '100%' }} />
      </Box>
      <Box sx={{ mb: 4 }}>
        <button onClick={() => setActivetab(1)}
          style={{
            borderRadius: "20px",
            backgroundColor: "white",
            height: "40px",
            width: "150px",
            marginRight: "15px",
            border: "none",
            cursor: 'pointer',
            alignItems: 'center'
          }}
        >
          View Collections
        </button>
        <button onClick={() => setActivetab(1)}
          style={{
            borderRadius: "20px",
            backgroundColor: "white",
            height: "40px",
            width: "150px",
            border: "none",
            cursor: 'pointer'
          }}
        >
          Explore Products
        </button>
      </Box>
      {/* Grid Section */}
      <Grid container spacing={20} justifyContent="center" sx={{ mt: 3, px: 2 }}>
        {[1, 2, 3].map((item) => (
          <Grid item xs={12} sm={4} md={4} key={item}
            sx={{ display: 'flex' }}
          >
            <Card sx={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="250"
                image={freedelivery}
                alt="Free delivery"
                sx={{ objectFit: 'contain', p: '2' }}
              />
              <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                <Typography variant="h6">Free Delivery</Typography>
                <Typography color="text.secondary">
                  Get your products delivered fast.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Home;
