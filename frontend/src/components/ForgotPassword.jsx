import React, { useState } from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  TextField,
  useMediaQuery,
  Box,
  CircularProgress, // Import CircularProgress for loader
} from "@mui/material";

const ForgotPassword = ({ open, handleClose }) => {
  const [emailSent, setEmailSent] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false); // State for loader
  const isMobile = useMediaQuery("(max-width:600px)");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true); // Start loader
    const data = new FormData(event.currentTarget);
    const email = data.get("email");
    // Handle forgot password logic (e.g., send reset link)
    console.log("Reset link sent to:", email);
    setEmail(email);
    setEmailSent(true);
    setLoading(false); // Stop loader
  };

  const handleVerifyCode = async (event) => {
    event.preventDefault();
    setLoading(true); // Start loader
    // Handle verification code logic
    console.log("Verification code entered:", verificationCode);
    // Redirect to update password page
    window.location.href = `/update-password?email=${email}&code=${verificationCode}`;
    setLoading(false); // Stop loader
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth={isMobile}>
      <DialogTitle>Forgot Password</DialogTitle>
      <DialogContent>
        <DialogContentText>
          {emailSent
            ? "Please enter the verification code sent to your email."
            : "Please enter your email address. We will send you a link to reset your password."}
        </DialogContentText>
        <form onSubmit={emailSent ? handleVerifyCode : handleSubmit}>
          {emailSent ? (
            <TextField
              autoFocus
              margin="dense"
              id="verificationCode"
              name="verificationCode"
              label="Verification Code"
              type="text"
              fullWidth
              variant="outlined"
              required
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
            />
          ) : (
            <TextField
              autoFocus
              margin="dense"
              id="email"
              name="email"
              label="Email Address"
              type="email"
              fullWidth
              variant="outlined"
              required
            />
          )}
          <DialogActions>
            <Button onClick={handleClose} color="primary">
              Cancel
            </Button>
            <Button type="submit" color="primary" disabled={loading}>
              {loading ? (
                <CircularProgress size={24} />
              ) : emailSent ? (
                "Verify"
              ) : (
                "Send"
              )}
            </Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ForgotPassword;
