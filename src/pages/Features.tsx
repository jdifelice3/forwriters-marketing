import { Container, Typography, Grid } from "@mui/material";
import FeatureCard from "../components/FeatureCard";

export default function Features() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight="bold" gutterBottom sx={{textAlign: "center"}}>
        Features
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4, textAlign: "center" }}>
        Everything you need to run critique groups smoothly.
      </Typography>

      <Grid container spacing={4} sx={{ml:"40px"}}>
        <Grid sx={{width: "500px"}} >
          <FeatureCard
            title="Unlimited Readings"
            description="Manage weekly, monthly, and special event readings with no friction."
          />
        </Grid>

        <Grid  sx={{width: "500px"}}>
          <FeatureCard
            title="Versioned Manuscript Uploads"
            description="Track progress over time with automatic versioning and comparison tools."
          />
        </Grid>

        <Grid  sx={{width: "500px"}}>
          <FeatureCard
            title="Comment Extraction"
            description="Upload Word files with comments — we extract and organize all feedback."
          />
        </Grid>

        <Grid  sx={{width: "500px"}}>
          <FeatureCard
            title="AI & Plagiarism Checks"
            description="Optional integration with CopyLeaks or GPTZero for originality reports."
          />
        </Grid>
      </Grid>
    </Container>
  );
}
