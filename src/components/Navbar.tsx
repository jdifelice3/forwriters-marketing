import { useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export const Navbar = () => {
    const navigate = useNavigate();
  
    return (
    <AppBar position="static" elevation={1} sx={{backgroundColor:"#f5f5f5", maxWidth:'100%',  margin: '0 auto' }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        {/* <img
            src="/forWriters-logo-black.png"
            alt="forWriters"
            style={{ width: 75, height: "auto", display: "block" }}
        />
        <span
            style={{
                fontFamily: "Thebarstaindemo",
                fontSize: "2.5rem",
                fontWeight: "bolder",
                color: "#333",
                // marginLeft: "0.5rem",
                marginLeft: "-59.5rem",
            }}
            onClick={() => navigate("/")}
        >
            forWriters
        </span> */}
        <Typography
          //variant="h6"
          component={RouterLink}
          to="/"
          sx={{
            fontFamily: "Thebarstaindemo",
            fontSize: "2.5em",
            fontWeight: "bolder",
                color: "#333",
            textDecoration: "none"
          }}
          //sx={{ textDecoration: "none", color: "inherit" }}
        >
          forWriters
        </Typography>

        <Box>
          <Button color="primary" component={RouterLink} to="/features">
            Features
          </Button>
          <Button color="primary" component={RouterLink} to="/pricing">
            Pricing
          </Button>
          <Button color="primary" component={RouterLink} to="/about">
            About
          </Button>
          <Button color="primary" component={RouterLink} to="/faq">
            FAQ
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
export default Navbar;