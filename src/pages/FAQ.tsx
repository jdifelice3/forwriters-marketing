import { Container, Typography, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function FAQ() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h3" fontWeight="bold" gutterBottom sx={{textAlign: "center"}}>
        FAQ
      </Typography>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          Is forWriters free?
        </AccordionSummary>
        <AccordionDetails>
          Yes! Most writers start with the free plan. Group administrators can upgrade for additional features.
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          Do you store my manuscripts?
        </AccordionSummary>
        <AccordionDetails>
          Yes — securely, with version history. You can delete them at any time.
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          How accurate is AI-detection?
        </AccordionSummary>
        <AccordionDetails>
          AI-generation detection is imperfect and should be treated as a helpful signal, not definitive proof.
        </AccordionDetails>
      </Accordion>
    </Container>
  );
}
