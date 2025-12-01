import { Box, Typography, Link } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ mt: 8, py: 4, textAlign: "center", borderTop: "1px solid #ddd" }}>
      <Typography variant="body2">© {new Date().getFullYear()} forWriters</Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        <Link href="/privacy">Privacy Policy</Link> •{" "}
        <Link href="/terms">Terms of Service</Link>
      </Typography>
    </Box>
  );
}
