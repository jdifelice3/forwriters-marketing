import { Container, Typography } from "@mui/material";

export default function About() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight="bold" gutterBottom sx={{textAlign: "center"}}>
        About forWriters
      </Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        forWriters was created to solve a fundamental problem: critique groups
        were relying on scattered tools — email, Dropbox, Word documents, 
        Google Docs, Discord, and spreadsheets. We built a platform that brings
        all critique workflows into one place.
      </Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        Our mission is simple: make it easier for writers to help each other.
      </Typography>
    </Container>
  );
}
