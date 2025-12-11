import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button, TextField, Typography, Paper, Box } from "@mui/material";
import Loader from "../utils/Loader"; // Import Loader component

const API_BASE_URL = "http://localhost:5000";

const CompareTexts = () => {
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [plagiarismPercentage, setPlagiarismPercentage] = useState(null);
  const [highlightedLines, setHighlightedLines] = useState([]);
  const [relatedLinks, setRelatedLinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPlagiarismPercentage(null);
    setHighlightedLines([]);
    setRelatedLinks([]);

    try {
      const { data } = await axios.post(`${API_BASE_URL}/detect`, {
        text1,
        text2,
      });
      setPlagiarismPercentage(data.plagiarism_percentage);
      setHighlightedLines(data.highlighted_lines || []);

      const searchResponse = await axios.get(
        `${API_BASE_URL}/search?query=${encodeURIComponent(text1)}`
      );
      const links = searchResponse.data.links || [];
      setRelatedLinks(links);
      navigate("/results", { state: { results: data, relatedLinks: links } });
    } catch (error) {
      console.error("Error detecting plagiarism:", error);
    }

    setLoading(false);
  };

  return (
    <Box sx={{ maxWidth: "900px", mx: "auto", mt: 2, p: { xs: 2, md: 3 } }}>
      {loading && <Loader message="Comparing texts, please wait..." />}{" "}
      <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        Back
      </Button>
      <Typography variant="h5" fontWeight="bold" mb={2} textAlign="left">
        Compare Two Texts for Plagiarism
      </Typography>
      <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <TextField
            label="Enter the first text"
            multiline
            rows={6}
            fullWidth
            value={text1}
            onChange={(e) => setText1(e.target.value)}
            sx={{ mb: 3 }}
          />

          <TextField
            label="Enter the second text"
            multiline
            rows={6}
            fullWidth
            value={text2}
            onChange={(e) => setText2(e.target.value)}
            sx={{ mb: 3 }}
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ width: { xs: "100%", md: "20%" }, py: 1.5 }}
          >
            Compare Texts
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default CompareTexts;
