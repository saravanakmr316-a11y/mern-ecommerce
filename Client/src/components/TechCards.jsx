import { Card, CardContent, CardMedia, Typography, Grid, Button } from "@mui/material";

function TechCards() {
  const data = [
    {
      title: "Laptops",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
      desc: "High performance laptops for work & gaming",
    },
    {
      title: "Smartphones",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      desc: "Latest smartphones with amazing features",
    },
    {
      title: "Accessories",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
      desc: "Headphones, keyboards & more",
    },
  ];

  return (
    <Grid container spacing={3} sx={{ p: 4,display:'flex',justifyContent:'space-around',alignItems:'center'}}>
      {data.map((item, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card
            sx={{
              borderRadius: 3,
              transition: "0.3s",
              "&:hover": {
                transform: "scale(1.05)",
                boxShadow: 6,
              },
            }}
          >
            <CardMedia
              component="img"
              height="200"
              image={item.image}
              alt={item.title}
            />

            <CardContent>
              <Typography variant="h6" fontWeight="bold">
                {item.title}
              </Typography>

              <Typography variant="body2" sx={{ mt: 1 }}>
                {item.desc}
              </Typography>

              <Button sx={{ mt: 2 }} variant="contained">
                Explore
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default TechCards;