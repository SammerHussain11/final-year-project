import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

const Loader = ({ message }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        bgcolor: "rgba(255, 255, 255, 0.8)",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 9999,
        // Responsive styles
        "@media (max-width: 600px)": {
          "& .MuiCircularProgress-root": {
            width: "40px !important",
            height: "40px !important",
          },
          "& .MuiTypography-root": {
            fontSize: "1rem",
          },
        },
      }}
    >
      <CircularProgress size={80} />
      <Typography variant="h6" sx={{ mt: 2 }}>
        {message}
      </Typography>
    </Box>
  );
};

export default Loader;
