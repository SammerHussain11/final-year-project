import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button, TextField, Typography, Box } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Loader from "../utils/Loader"; // Import Loader component

const API_BASE_URL = "http://localhost:5000";

const PlagiarismDetection = () => {
  const [text, setText] = useState("");
  const [documentFile, setDocumentFile] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setDocumentFile(file);
    setText("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResults(null);
    setLoading(true);

    try {
      let responseData = null;
      if (text.trim()) {
        const { data } = await axios.post(`${API_BASE_URL}/detect`, {
          text1: text,
          text2: text,
        });
        responseData = data;
      }
      if (documentFile) {
        const formData = new FormData();
        formData.append("document", documentFile);
        const { data } = await axios.post(
          `${API_BASE_URL}/single_document_plagiarism`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        responseData = data;
      }
      if (responseData) {
        setResults(responseData);
        navigate("/results", {
          state: { results: responseData },
        }); // Navigate to /results
      }
    } catch (error) {
      setResults({ error: "Error: Unable to process. Try again later." });
    }
    setLoading(false);
  };

  return (
    <Box sx={{ maxWidth: "900px", mx: "auto", mt: 2, p: 3 }}>
      {loading && <Loader message="Checking for plagiarism, please wait..." />}{" "}
      <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        Back
      </Button>
      <Typography variant="h5" fontWeight="bold" mb={2} textAlign="left">
        Enter a text or upload a document to check for plagiarism
      </Typography>
      <Box
        sx={{
          p: 3,
          boxShadow: 3,
          borderRadius: 2,
          bgcolor: "background.paper",
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{ maxWidth: 1000, margin: "auto" }}
        >
          <TextField
            multiline
            rows={12}
            fullWidth
            placeholder="Enter text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            sx={{ mb: 2 }}
          />

          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <Button
              variant="contained"
              color="secondary"
              component="label"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                textTransform: "none",
              }}
            >
              <CloudUploadIcon /> Upload File
              <input
                type="file"
                onChange={handleFileChange}
                accept=".txt,.pdf,.docx"
                hidden
              />
            </Button>
            {documentFile && (
              <Typography
                variant="body1"
                sx={{ ml: 0, wordBreak: "break-word" }}
              >
                {documentFile.name}
              </Typography>
            )}
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              justifyContent: "center",
              mt: 5,
            }}
          >
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ minWidth: 200, margin: "0 auto" }}
            >
              Check Plagiarism
            </Button>
          </Box>
        </form>
      </Box>
      {results && (
        <Typography variant="h6" sx={{ mt: 2 }}>
          Plagiarism Percentage: {results.plagiarism_percentage}%
        </Typography>
      )}
    </Box>
  );
};

export default PlagiarismDetection;
