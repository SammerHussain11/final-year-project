import {
  Box,
  Button,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaFileAlt,
  FaShieldAlt,
  FaCheckCircle,
  FaUserCheck,
  FaClipboardCheck,
} from "react-icons/fa";
import homeImage from "../assets/images/home-image.jpg";
import { NavLink } from "react-router-dom";

const fadeIn = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const services = [
  {
    icon: <FaSearch size={40} color="#1976D2" />,
    title: "Real-Time Plag Detect",
    description: "Instantly analyze content for duplicate or copied text.",
  },
  {
    icon: <FaFileAlt size={40} color="#1976D2" />,
    title: "Multiple File Support",
    description: "Upload PDF, DOCX, or TXT files for analysis.",
  },
  {
    icon: <FaCheckCircle size={40} color="#1976D2" />,
    title: "AI-Powered Accuracy",
    description: "Advanced AI ensures precise and accurate results.",
  },
  {
    icon: <FaShieldAlt size={40} color="#1976D2" />,
    title: "Secure & Confidential",
    description: "Your data is encrypted for privacy.",
  },
  {
    icon: <FaUserCheck size={40} color="#1976D2" />,
    title: "User-Friendly Interface",
    description: "Easy-to-use platform for all users.",
  },
  {
    icon: <FaClipboardCheck size={40} color="#1976D2" />,
    title: "Detailed Reports",
    description: "Generate detailed plagiarism reports.",
  },
];

const steps = [
  {
    step: "01",
    title: "Upload Document",
    description: "Simply upload your text or document for analysis.",
  },
  {
    step: "02",
    title: "AI Scanning",
    description: "Our AI scans the content for duplicate text.",
  },
  {
    step: "03",
    title: "Get Results",
    description: "Receive a detailed plagiarism report.",
  },
];

const HomePage = () => {
  return (
    <Box
      sx={{
        bgcolor: "#F9FAFC",
        minHeight: "100vh",
        py: 5,
      }}
    >
      {/* HERO SECTION */}
      <Container
        maxWidth="lg"
        sx={{
          backgroundImage: `url(${homeImage})`,
          backgroundSize: { xs: "contain", md: "cover" },
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          py: { xs: 0, md: 0 }, // Reduced padding for mobile view by 90%
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          minHeight: "70vh",
        }}
      >
        <Grid container alignItems="center" spacing={4}>
          <Grid item xs={12} md={6}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              variants={fadeIn}
            >
              <Typography
                variant="h3"
                fontWeight="bold"
                color="#1976D2"
                sx={{
                  fontSize: { xs: "1.5rem", md: "3rem" },
                  textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                  textAlign: "left",
                  mt: { xs: 2, md: 0 },
                }}
              >
                Welcome to <br />{" "}
                <span style={{ color: "#FF5722" }}>Content Examiner</span>
              </Typography>

              {/* Reduced paragraph text size on mobile */}
              <Typography
                variant="h6"
                color="gray"
                mt={2}
                sx={{
                  textAlign: "left",
                  fontSize: { xs: "0.85rem", md: "1.25rem" },
                }}
              >
                Detect plagiarism with precision. Our AI-powered tool ensures
                accurate results.
              </Typography>

              <Box mt={4} sx={{ textAlign: "left" }}>
                {/* Adjusted button size for mobile */}
                <Button
                  variant="contained"
                  component={NavLink}
                  to="/check-plagiarism"
                  sx={{
                    mr: 2,
                    bgcolor: "#1976D2",
                    px: { xs: 2, md: 4 },
                    py: { xs: 1, md: 1.5 },
                    fontSize: { xs: "0.75rem", md: "1rem" },
                  }}
                >
                  Get Started
                </Button>
                <Button
                  component={NavLink}
                  to="/aboutus"
                  variant="outlined"
                  sx={{
                    borderColor: "#1976D2",
                    color: "#1976D2",
                    px: { xs: 2, md: 4 },
                    py: { xs: 1, md: 1.5 },
                    fontSize: { xs: "0.75rem", md: "1rem" },
                  }}
                >
                  Learn More
                </Button>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* SERVICES SECTION */}
      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <Typography
          variant="h3"
          fontWeight="bold"
          textAlign="center"
          color="#1976D2"
        >
          Our Features
        </Typography>
        <Grid container spacing={4} justifyContent="center" mt={5}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card
                  sx={{
                    p: 3,
                    textAlign: "center",
                    borderRadius: 3,
                    boxShadow: 3,
                    height: "100%", // Ensure cards have the same height
                  }}
                >
                  {service.icon}
                  <CardContent>
                    <Typography variant="h6" fontWeight="bold">
                      {service.title}
                    </Typography>
                    <Typography variant="body2" color="gray">
                      {service.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* HOW IT WORKS */}
      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <Typography
          variant="h3"
          fontWeight="bold"
          textAlign="center"
          color="#1976D2"
        >
          How It Works
        </Typography>
        <Grid container spacing={4} justifyContent="center" mt={5}>
          {steps.map((step, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card
                  sx={{
                    p: 3,
                    textAlign: "center",
                    borderRadius: 3,
                    boxShadow: 3,
                    height: "100%", // Ensure cards have the same height
                  }}
                >
                  <Typography variant="h4" color="#1976D2">
                    {step.step}
                  </Typography>
                  <Typography variant="h6" fontWeight="bold">
                    {step.title}
                  </Typography>
                  <Typography variant="body2" color="gray">
                    {step.description}
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CONTACT SECTION */}
      <Container maxWidth="md" sx={{ mt: 10, textAlign: "center" }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
          variants={fadeIn}
        >
          <Typography variant="h3" fontWeight="bold" color="#1976D2">
            Contact Us
          </Typography>
          <Box
            component="form"
            action="https://api.web3forms.com/submit"
            method="POST"
            sx={{ mt: 3 }}
          >
            <input
              type="hidden"
              name="access_key"
              value="442711e5-32a8-4e61-8815-f91aa00dea57"
            />
            <TextField
              label="Your Email"
              name="email"
              fullWidth
              required
              sx={{ mt: 2 }}
            />
            <TextField
              label="Your Message"
              name="message"
              fullWidth
              multiline
              rows={4}
              sx={{ mt: 2 }}
              required
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{ mt: 3, bgcolor: "#1976D2" }}
            >
              Send Message
            </Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default HomePage;
