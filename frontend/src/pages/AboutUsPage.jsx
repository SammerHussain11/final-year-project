import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  TextField,
  Button,
} from "@mui/material";
import { motion } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import member1 from "../assets/images/member1.jpeg";
import member2 from "../assets/images/member2.jpeg";
import member3 from "../assets/images/member3.jpeg";
import member4 from "../assets/images/member4.jpeg";

const teamMembers = [
  {
    name: "Sammer Hussain",
    role: "Team Lead & Developer",
    image: member1,
    description:
      "Passionate about AI and web development, leading the project with a vision for the future.",
  },
  {
    name: "Mujahid Ali",
    role: "Backend Developer",
    image: member2,
    description:
      "Specialized in backend development, ensuring seamless data processing and security.",
  },
  {
    name: "Sajad Ali",
    role: "Frontend Designer",
    image: member3,
    description:
      "Crafting an intuitive and stunning UI to provide the best user experience.",
  },
  {
    name: "Naveed Ahmad",
    role: "Research & AI Specialist",
    image: member4,
    description:
      "Bringing AI expertise to enhance the project's plagiarism detection accuracy.",
  },
];

const AboutUsPage = () => {
  const navigate = useNavigate(); // Initialize navigate

  return (
    <Container maxWidth="lg" sx={{ mt: 5, color: "#1E2A38" }}>
      <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        Back
      </Button>
      {/* MOTIVE SECTION */}
      <Box textAlign="center" mb={8}>
        <Typography variant="h3" fontWeight="bold" color="#1976D2">
          Our Mission & Vision
        </Typography>
        <Typography
          variant="h6"
          color="gray"
          mt={2}
          maxWidth="800px"
          mx="auto"
          sx={{ fontSize: { xs: "0.875rem", sm: "1rem" } }}
        >
          We built <b>Content Examiner</b>, an advanced{" "}
          <b>plagiarism detection system</b>, to uphold{" "}
          <b>content originality</b>, empower <b>students</b> and{" "}
          <b>professionals</b>, and combat <b>academic dishonesty</b>. With our{" "}
          <b>AI-driven technology</b>, we ensure <b>precision, efficiency,</b>{" "}
          and an <b>intuitive user experience</b>, making plagiarism detection
          faster and more reliable than ever before.
        </Typography>
      </Box>

      {/* TEAM MEMBERS SECTION */}
      <Grid container spacing={2} justifyContent="center">
        {teamMembers.map((member, index) => (
          <Grid item xs={6} sm={3} key={index}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Card
                sx={{
                  textAlign: "center",
                  borderRadius: 3,
                  boxShadow: 3,
                  maxWidth: 250,
                  mx: "auto",
                }}
              >
                <CardMedia
                  component="img"
                  height="350"
                  image={member.image}
                  alt={member.name}
                  sx={{ objectFit: "cover", borderRadius: "3px 3px 0 0" }}
                />
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {member.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {member.role}
                  </Typography>
                  <Typography variant="body2" mt={1} color="gray">
                    {member.description}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* CONTACT SECTION */}
      <Box mt={10}>
        <Typography
          variant="h3"
          fontWeight="bold"
          color="#1976D2"
          textAlign="center"
        >
          Get in Touch
        </Typography>
        <Typography variant="h6" color="gray" mt={2} textAlign="center">
          Have a question? Need support? Feel free to reach out to us!
        </Typography>

        <Grid container spacing={4} justifyContent="center" mt={5}>
          {/* Contact Form */}
          <Grid item xs={12} sm={12} md={7} lg={6}>
            <Box
              component="form"
              action="https://api.web3forms.com/submit"
              method="POST"
              sx={{
                display: "grid",
                gap: 2,
                p: 3,
                borderRadius: 3,
                boxShadow: 3,
                bgcolor: "white",
              }}
            >
              <input
                type="hidden"
                name="access_key"
                value="442711e5-32a8-4e61-8815-f91aa00dea57"
              />
              <TextField
                fullWidth
                label="Your Name"
                name="name"
                variant="outlined"
                required
              />
              <TextField
                fullWidth
                label="Your Email"
                name="email"
                variant="outlined"
                type="email"
                required
              />
              <TextField
                fullWidth
                label="Your Message"
                name="message"
                variant="outlined"
                multiline
                rows={4}
                required
              />
              <Button
                type="submit"
                variant="contained"
                sx={{ bgcolor: "#1976D2", py: 1.5, fontSize: "1rem" }}
              >
                Send Message
              </Button>
            </Box>
          </Grid>

          {/* Contact Information */}
          <Grid item xs={12} sm={12} md={5} lg={4}>
            <Box
              sx={{
                p: 3,
                borderRadius: 3,
                boxShadow: 3,
                bgcolor: "white",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "start",
              }}
            >
              <Typography variant="h5" fontWeight="bold" color="#1976D2">
                Contact Information
              </Typography>

              <Box display="flex" alignItems="center" mt={3}>
                <FaEnvelope size={22} color="#1976D2" />
                <Typography variant="body1" ml={2}>
                  sammerhussain5121472@gmail.com
                </Typography>
              </Box>

              <Box display="flex" alignItems="center" mt={3}>
                <FaMapMarkerAlt size={22} color="#1976D2" />
                <Typography variant="body1" ml={2}>
                  Quest Nawabshah, Pakistan
                </Typography>
              </Box>

              <Box display="flex" alignItems="center" mt={3}>
                <FaPhone size={22} color="#1976D2" />
                <Typography variant="body1" ml={2}>
                  +92 307 3461499
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AboutUsPage;
