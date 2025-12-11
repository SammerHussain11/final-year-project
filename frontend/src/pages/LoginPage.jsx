import { useState, useEffect } from "react"; // Import useEffect
import {
  Box,
  Button,
  Checkbox,
  Container,
  Grid2,
  TextField,
  Typography,
  Link,
  Alert, // Import Alert for error messages
  Snackbar, // Import Snackbar for success messages
  useMediaQuery, // Import useMediaQuery for responsive design
  CircularProgress, // Import CircularProgress for loading indicator
} from "@mui/material";
import { ArrowBack } from "@mui/icons-material"; // Import ArrowBack from @mui/icons-material
import axios from "axios"; // Import axios for API calls
import { useNavigate, useLocation } from "react-router-dom"; // Import useNavigate and useLocation for redirection

const LoginPage = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(""); // State for API error messages
  const [rememberMe, setRememberMe] = useState(false); // State for "Remember me" checkbox
  const [successMessage, setSuccessMessage] = useState(""); // State for success message
  const [loading, setLoading] = useState(false); // State for loading indicator
  const navigate = useNavigate(); // Initialize useNavigate
  const location = useLocation(); // Get current location
  const isMobile = useMediaQuery("(max-width:600px)"); // Check if the screen size is mobile

  useEffect(() => {
    if (location.pathname === "/signup") {
      setIsSignUp(true);
    } else {
      setIsSignUp(false);
    }
  }, [location.pathname]); // Update isSignUp based on the current route

  const handleSwitch = () => {
    const newPath = isSignUp ? "/signin" : "/signup";
    navigate(newPath); // Navigate to the appropriate route
    setFormData({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setErrors({});
    setApiError(""); // Reset API error message
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (isSignUp) {
      if (!formData.fullName) newErrors.fullName = "Full Name is required";
      if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = "Passwords do not match";
    }
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true); // Start loading
    try {
      if (isSignUp) {
        // Sign up logic
        const response = await axios.post("http://localhost:5000/signup", {
          username: formData.fullName,
          email: formData.email,
          password: formData.password,
        });
        setSuccessMessage("Successfully registered! Redirecting to sign in...");
        setTimeout(() => {
          navigate("/signin");
        }, 3000); // Redirect after 3 seconds
        setLoading(false); // Stop loading
      } else {
        // Sign in logic
        const response = await axios.post("http://localhost:5000/signin", {
          email: formData.email,
          password: formData.password,
          rememberMe: rememberMe, // Include rememberMe in the sign-in API call
        });
        localStorage.setItem("token", response.data.token); // Store token
        const from = location.state?.from?.pathname || "/check-plagiarism"; // Redirect to the originally requested page or /check-plagiarism
        navigate(from); // Redirect to the originally requested page or /check-plagiarism
      }
    } catch (error) {
      setApiError(error.response?.data?.error || "An error occurred");
    }
    setLoading(false); // Stop loading
  };

  const handleSocialLogin = async (provider) => {
    try {
      const response = await axios.get(
        `http://localhost:5000/auth/${provider}`
      );
      localStorage.setItem("token", response.data.token); // Store token
      const from = location.state?.from?.pathname || "/";
      navigate(from); // Redirect to the originally requested page or home page
    } catch (error) {
      setApiError(error.response?.data?.error || "An error occurred");
    }
  };

  const handleBack = () => {
    navigate(-1); // Navigate back to the previous page
  };

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          mt: 4,
          p: 4,
          boxShadow: 3,
          borderRadius: 2,
          textAlign: "left", // Change textAlign to left
          ...(isMobile && { mt: 4, p: 2 }), // Adjust margin and padding for mobile
        }}
      >
        <Button startIcon={<ArrowBack />} onClick={handleBack} sx={{ mb: 2 }}>
          Back
        </Button>
        <Typography variant="h5" gutterBottom>
          {isSignUp ? "Sign Up" : "Sign In"}
        </Typography>
        {apiError && <Alert severity="error">{apiError}</Alert>}{" "}
        {/* Display API error */}
        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <TextField
              margin="normal"
              fullWidth
              label="Full Name"
              name="fullName"
              variant="outlined"
              required
              value={formData.fullName}
              onChange={handleChange}
              error={!!errors.fullName}
              helperText={errors.fullName}
            />
          )}
          <TextField
            margin="normal"
            fullWidth
            label="Email"
            name="email"
            variant="outlined"
            required
            value={formData.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
          />
          <TextField
            margin="normal"
            fullWidth
            label="Password"
            name="password"
            type="password"
            variant="outlined"
            required
            value={formData.password}
            onChange={handleChange}
            error={!!errors.password}
            helperText={errors.password}
          />
          {isSignUp && (
            <TextField
              margin="normal"
              fullWidth
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              variant="outlined"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
            />
          )}
          {!isSignUp && (
            <Box
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              flexDirection={isMobile ? "column" : "row"} // Stack elements vertically on mobile
            >
              <Box display="flex" alignItems="center">
                <Checkbox
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <Typography variant="body2">Remember me</Typography>
              </Box>
              <Link href="/forgot-password" variant="body2">
                Forgot your password?
              </Link>
            </Box>
          )}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            sx={{ mt: 2, textAlign: "center" }} // Center the button text
            disabled={loading} // Disable button when loading
          >
            {loading ? (
              <CircularProgress size={24} />
            ) : isSignUp ? (
              "Sign Up"
            ) : (
              "Sign In"
            )}
          </Button>
        </form>
        <Typography variant="body2" sx={{ mt: 2, textAlign: "center" }}>
          {isSignUp ? "Already have an account?" : "Don't have an account?"}
          <Link href="#" onClick={handleSwitch}>
            {isSignUp ? "Sign in" : "Sign up"}
          </Link>
        </Typography>
      </Box>
      <Snackbar
        open={!!successMessage}
        autoHideDuration={3000}
        onClose={() => setSuccessMessage("")}
        message={successMessage}
      />
    </Container>
  );
};

export default LoginPage;
