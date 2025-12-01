import { Box, Typography, Button, Container } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function Hero() {
  return (
    <Box sx={{ pt: 8, pb: 6, textAlign: "center" }}>
      <Container maxWidth="md">
        <Typography variant="h2" fontWeight="bold" gutterBottom>
          The easiest way to manage critique groups & manuscript feedback.
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Built for writers, workshops, and critique teams — forWriters handles all
          the logistics so you can focus on writing.
        </Typography>

        <Button
          variant="contained"
          size="large"
          component={RouterLink}
          to="/pricing"
          sx={{ mr: 2 }}
        >
          Get Started Free
        </Button>

        <Button variant="outlined" size="large" component={RouterLink} to="/features">
          View Features
        </Button>
      </Container>
    </Box>
  );
}
