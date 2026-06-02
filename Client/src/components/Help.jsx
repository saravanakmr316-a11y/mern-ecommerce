import React from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const Help = () => {
  return (
    <Box sx={{ backgroundColor: "#f9f9f9", minHeight: "100vh", py: 13 }}>
      <Container maxWidth="lg">

        {/* Title */}
        <Typography variant="h4" fontWeight="bold" mb={3}>
          Help & Support
        </Typography>

        {/* Search */}
        <TextField
          fullWidth
          placeholder="Search for orders, returns, payments..."
          sx={{ backgroundColor: "#fff", borderRadius: 2, mb: 5 }}
        />

        {/* Help Categories */}
        <Grid container spacing={3} mb={5}>
          {[
            "My Orders",
            "Returns & Refunds",
            "Payments",
            "Account Settings",
            "Shipping Information",
            "Warranty"
          ].map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  p: 2,
                  cursor: "pointer",
                  transition: "0.3s",
                  "&:hover": {
                    boxShadow: 6,
                    transform: "translateY(-5px)"
                  }
                }}
              >
                <CardContent>
                  <Typography variant="h6">{item}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* FAQ Section */}
        <Typography variant="h5" fontWeight="bold" mb={2}>
          Frequently Asked Questions
        </Typography>

        {[
          {
            q: "How can I track my order?",
            a: "Go to My Orders section in your account dashboard to track your shipment."
          },
          {
            q: "How long does refund take?",
            a: "Refund will be processed within 5-7 business days after approval."
          },
          {
            q: "What payment methods are supported?",
            a: "We support UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery."
          }
        ].map((faq, index) => (
          <Accordion key={index}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>{faq.q}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>{faq.a}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}

        {/* Contact Support */}
        <Box mt={6}>
          <Typography variant="h5" fontWeight="bold" mb={3}>
            Need More Help?
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Live Chat</Typography>
                  <Button variant="contained" fullWidth sx={{ mt: 2 }}>
                    Start Chat
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Call Support</Typography>
                  <Typography mt={1}>1800-123-4567</Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6">Raise Ticket</Typography>
                  <Button variant="outlined" fullWidth sx={{ mt: 2 }}>
                    Submit Request
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

      </Container>
    </Box>
  );
};

export default Help;