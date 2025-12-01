import { Container, Grid } from "@mui/material";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";

export default function Home() {
  return (
    <>
      <Hero />
      <Container>
        <Grid container spacing={4}>
          <Grid size={6}>
            <FeatureCard
              title="Organized Readings"
              description="Set schedules, assign authors, and manage manuscript submissions without email chaos."
            />
          </Grid>

          <Grid size={6} >
            <FeatureCard
              title="DOCX Comment Extraction"
              description="We extract every inline comment from reviewers and present them in a clean, searchable list."
            />
          </Grid>

          <Grid size={6} >
            <FeatureCard
              title="Plagiarism & AI Detection"
              description="Industry-leading detection helps ensure originality and academic/professional integrity."
            />
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
