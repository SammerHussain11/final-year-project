import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button, Typography, Paper, Box, TextField } from "@mui/material";
import Loader from "../utils/Loader"; // Import Loader component

const API_BASE_URL = "http://localhost:5000";

const CompareDocuments = () => {
  const [plagiarismPercentage, setPlagiarismPercentage] = useState(null);
  const [highlightedLines, setHighlightedLines] = useState([]);
  const [relatedLinks, setRelatedLinks] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setPlagiarismPercentage(null);
    setHighlightedLines([]);
    setRelatedLinks([]);
    setLoading(true);

    const formData = new FormData();
    formData.append("file1", e.target.file1.files[0]);
    formData.append("file2", e.target.file2.files[0]);

    try {
      const response = await axios.post(
        `${API_BASE_URL}/compare_documents`,
        formData
      );
      const data = response.data;

      if (data.error) {
        setError(data.error);
      } else {
        setPlagiarismPercentage(data.plagiarism_percentage);
        setHighlightedLines(data.highlighted_lines);

        const searchResponse = await axios.get(
          `${API_BASE_URL}/search?query=${encodeURIComponent(data.text1)}`
        );
        const links = searchResponse.data.links || [];
        setRelatedLinks(links);
        navigate("/results", { state: { results: data, relatedLinks: links } }); // Navigate to /results
      }
    } catch (err) {
      setError("Error comparing documents. Please try again.");
    }
    setLoading(false);
  };

  return (
    <Box sx={{ maxWidth: "900px", mx: "auto", mt: 2, p: 3 }}>
      {loading && <Loader message="Comparing documents, please wait..." />}{" "}
      <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        Back
      </Button>
      <Typography
        variant="h5"
        fontWeight="bold"
        mb={2}
        textAlign="left"
        color="#333333"
      >
        Compare Two Documents
      </Typography>
      <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <Typography variant="h6" gutterBottom color="#333333">
            Upload Documents
          </Typography>

          <TextField
            type="file"
            name="file1"
            fullWidth
            required
            sx={{ mb: 2 }}
            slotProps={{ htmlInput: { accept: ".pdf,.doc,.docx,.txt" } }} // Updated to use slotProps.htmlInput
          />
          <TextField
            type="file"
            name="file2"
            fullWidth
            required
            sx={{ mb: 2 }}
            slotProps={{ htmlInput: { accept: ".pdf,.doc,.docx,.txt" } }} // Updated to use slotProps.htmlInput
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ py: 1.5, bgcolor: "primary" }}
          >
            Compare
          </Button>
        </form>
      </Paper>
      {error && (
        <Typography color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}
    </Box>
  );
};

export default CompareDocuments;
