import {
  Box,
  Typography,
  Grid2,
  IconButton,
  Link,
  useMediaQuery,
} from "@mui/material";
import { Facebook, Twitter, LinkedIn, GitHub } from "@mui/icons-material";

const Footer = () => {
  const isMobile = useMediaQuery("(max-width:600px)"); // Check if the screen size is mobile

  return (
    <Box
      sx={{
        backgroundColor: "#333333", // Dark grayish-blue background
        color: "#E0E0E0", // Light gray text for readability
        py: 5,
        px: 3,
        mt: 5,
        ...(isMobile && { py: 3, px: 2 }), // Adjust padding for mobile
      }}
    >
      <Grid2 container spacing={4} justifyContent="center" alignItems="center">
        {/* About Section */}
        <Grid2 item xs={12} sm={6} md={3}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            About Us
          </Typography>
          <Typography variant="body2">
            Our plagiarism detection system ensures content originality and
            academic integrity with cutting-edge AI technology.
          </Typography>
        </Grid2>

        {/* Quick Links */}
        <Grid2 item xs={12} sm={6} md={3}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Quick Links
          </Typography>
          <Box>
            <Link
              href="#"
              sx={{
                color: "#B0BEC5",
                textDecoration: "none",
                display: "block",
                "&:hover": { color: "#ffffff" },
              }}
            >
              Home
            </Link>
            <Link
              href="#"
              sx={{
                color: "#B0BEC5",
                textDecoration: "none",
                display: "block",
                "&:hover": { color: "#ffffff" },
              }}
            >
              Features
            </Link>
            <Link
              href="#"
              sx={{
                color: "#B0BEC5",
                textDecoration: "none",
                display: "block",
                "&:hover": { color: "#ffffff" },
              }}
            >
              Pricing
            </Link>
            <Link
              href="#"
              sx={{
                color: "#B0BEC5",
                textDecoration: "none",
                display: "block",
                "&:hover": { color: "#ffffff" },
              }}
            >
              Contact
            </Link>
          </Box>
        </Grid2>

        {/* Contact */}
        <Grid2 item xs={12} sm={6} md={3}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Contact
          </Typography>
          <Typography variant="body2">
            Email: sammerhussain5121472@gmail.com
          </Typography>
          <Typography variant="body2">Phone: +923073461499</Typography>
          <Typography variant="body2">
            Location: Quest Nawabshah, Pakistan
          </Typography>
        </Grid2>

        {/* Social Media */}
        <Grid2 item xs={12} sm={6} md={3}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Follow Us
          </Typography>
          <Box display="flex" gap={1}>
            <IconButton
              href="https://www.facebook.com/share/18QMhzHDAC/"
              sx={{ color: "#B0BEC5", "&:hover": { color: "#ffffff" } }}
            >
              <Facebook />
            </IconButton>
            <IconButton
              href="#"
              sx={{ color: "#B0BEC5", "&:hover": { color: "#ffffff" } }}
            >
              <Twitter />
            </IconButton>
            <IconButton
              href="https://www.linkedin.com/in/sammer-hussain-41b391253?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              sx={{ color: "#B0BEC5", "&:hover": { color: "#ffffff" } }}
            >
              <LinkedIn />
            </IconButton>
            <IconButton
              href="https://github.com/SammerHussain11"
              sx={{ color: "#B0BEC5", "&:hover": { color: "#ffffff" } }}
            >
              <GitHub />
            </IconButton>
          </Box>
        </Grid2>
      </Grid2>

      {/* Copyright Section */}
      <Box
        textAlign="center"
        mt={4}
        pt={2}
        borderTop="1px solid rgba(255,255,255,0.2)"
      >
        <Typography variant="body2">
          © {new Date().getFullYear()} Content Examiner. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
