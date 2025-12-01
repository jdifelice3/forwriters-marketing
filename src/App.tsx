// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import Features from "./pages/Features";
import FAQ from "./pages/FAQ";
import About from "./pages/About";
//import Plagiarism from "./pages/Plagiarism";

export default function App() {

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/features" element={<Features />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
        {/* <Route path="/plagiarism" element={<Plagiarism />} /> */}
      </Routes>

      <Footer />
    </Router>
  );
}
