import { Container, Typography, Box } from "@mui/material";
import PricingTable from "../components/PricingTable";

export default function Pricing() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight="bold" gutterBottom sx={{textAlign: "center"}}>
        Pricing
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4, textAlign:"center" }}>
        Simple pricing for writers, groups, and professional programs.
      </Typography>
      <Box sx={{ml: "130px"}}>
        <PricingTable/>
      </Box>
    </Container>
  );
}
