import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

interface Tier {
  title: string;
  price: string;
  features: string[];
  buttonText: string;
  highlight?: boolean;
}

const tiers: Tier[] = [
  {
    title: "Free",
    price: "$0",
    buttonText: "Start Free",
    features: [
      "Create 1 writing group",
      "Upload manuscripts (5GB)",
      "DOCX/PDF feedback extraction",
      "Join unlimited groups",
      "Plagiarism preview only",
    ],
  },
  {
    title: "Pro Group",
    price: "$9/mo",
    buttonText: "Upgrade to Pro",
    highlight: true,
    features: [
      "Unlimited groups",
      "25GB storage",
      "Unlimited readings",
      "Priority feedback extraction",
      "5 plagiarism/AI reports per month",
      "Custom group URL",
      "Private/hidden groups",
    ],
  },
  {
    title: "Professional",
    price: "$29/mo",
    buttonText: "Go Professional",
    features: [
      "200GB storage",
      "Unlimited admins",
      "Advanced analytics",
      "Custom branding",
      "Unlimited plagiarism/AI reports",
      "Export all feedback + ZIP",
      "Bulk operations",
    ],
  },
];

export default function PricingTable() {
  return (
    <Box sx={{ py: 8, textAlign: "center" }}>
      <Grid container spacing={4}>
        {tiers.map((tier) => (
          <Grid key={tier.title}>
            <Card
              sx={{
                border: tier.highlight ? "2px solid #1976d2" : "1px solid #ccc",
              }}
            >
              <CardContent>
                <Typography variant="h5" fontWeight="bold">
                  {tier.title}
                </Typography>

                <Typography variant="h4" sx={{ my: 2 }}>
                  {tier.price}
                </Typography>

                <List dense>
                  {tier.features.map((f) => (
                    <ListItem key={f}>
                      <ListItemText primary={f} />
                    </ListItem>
                  ))}
                </List>

                <Button
                  fullWidth
                  variant={tier.highlight ? "contained" : "outlined"}
                  sx={{ mt: 2 }}
                >
                  {tier.buttonText}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
