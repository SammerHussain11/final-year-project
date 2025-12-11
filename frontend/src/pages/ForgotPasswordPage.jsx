import React, { useState } from "react";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress, // Import CircularProgress for loading indicator
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false); // State for loading indicator
  const navigate = useNavigate();

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true); // Start loading
      await axios.post("http://localhost:5000/forgot-password", { email });
      setSuccessMessage("Verification code sent to your email.");
      setStep(2);
    } catch (error) {
      setError(error.response?.data?.error || "An error occurred");
    }
    setLoading(false); // Stop loading
  };

  const handleCodeSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true); // Start loading
      await axios.post("http://localhost:5000/verify-code", { email, code });
      setSuccessMessage("Code verified. Logging in...");
      setTimeout(() => {
        navigate("/update-password");
      }, 3000);
    } catch (error) {
      setError(error.response?.data?.error || "An error occurred");
    }
    setLoading(false); // Stop loading
  };

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          mt: 4,
          p: 4,
          boxShadow: 3,
          borderRadius: 2,
          textAlign: "left",
        }}
      >
        <Typography variant="h5" gutterBottom>
          Forgot Password
        </Typography>
        {error && <Alert severity="error">{error}</Alert>}
        {successMessage && <Alert severity="success">{successMessage}</Alert>}
        {step === 1 ? (
          <form onSubmit={handleEmailSubmit}>
            <TextField
              margin="normal"
              fullWidth
              label="Email"
              name="email"
              variant="outlined"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              sx={{ mt: 2 }}
              disabled={loading} // Disable button when loading
            >
              {loading ? (
                <CircularProgress size={24} />
              ) : (
                "Send Verification Code"
              )}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleCodeSubmit}>
            <TextField
              margin="normal"
              fullWidth
              label="Verification Code"
              name="code"
              variant="outlined"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              sx={{ mt: 2 }}
              disabled={loading} // Disable button when loading
            >
              {loading ? <CircularProgress size={24} /> : "Verify Code"}
            </Button>
          </form>
        )}
      </Box>
    </Container>
  );
};

export default ForgotPasswordPage;
