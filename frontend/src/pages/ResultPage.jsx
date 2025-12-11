import React, { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Typography,
  Paper,
  Box,
  List,
  ListItem,
  Button,
  Card,
  CardContent,
  Divider,
} from "@mui/material"; // Import Divider
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from "recharts";
import { motion } from "framer-motion";
import Loader from "../utils/Loader";
import jsPDF from "jspdf"; // Import jsPDF
import html2canvas from "html2canvas"; // Import html2canvas for rendering DOM to canvas

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { results } = location.state;
  const resultRef = useRef(null); // Create a ref for the result content

  const plagiarismPercentage = results.plagiarism_percentage;
  const highlightedLines = results.highlighted_lines || [];
  const relatedLinks = results.search_results || [];
  const authorSearchResults = results.author_search_results || []; // Add author search results

  const data = [
    { name: "Plagiarism", value: plagiarismPercentage || 0 },
    { name: "Unique", value: 100 - (plagiarismPercentage || 0) },
  ];

  const COLORS = ["#d32f2f", "#4caf50"];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const exportToPDF = async () => {
    const element = resultRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("result-report.pdf");
  };

  if (!results) {
    return <Loader message="Fetching results, please wait..." />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Paper
        ref={resultRef} // Attach the ref to the content to be exported
        sx={{
          mt: { xs: 2, md: 4 },
          p: { xs: 2, md: 3 },
          borderRadius: 2,
          boxShadow: 3, // Increase shadow for a more premium look
          backgroundImage: "linear-gradient(to right, #ece9e6, #ece9e6)", // Add gradient background
        }}
      >
        <Button
          variant="contained"
          onClick={() => navigate(-1)}
          sx={{ mb: 2, backgroundColor: "#1976d2", color: "#fff" }} // Update button style
        >
          Back
        </Button>
        <Button
          variant="contained"
          onClick={exportToPDF}
          sx={{
            mb: 2,
            ml: 2,
            backgroundColor: "#4caf50",
            color: "#fff",
          }}
        >
          Export to PDF
        </Button>
        <Typography variant="h4" textAlign="center" gutterBottom>
          Results
        </Typography>

        <Card sx={{ mb: 3, boxShadow: 2 }}>
          <CardContent>
            <Typography variant="h5" textAlign="start">
              Plagiarism Score: {plagiarismPercentage}%
            </Typography>
            <Divider sx={{ my: 2 }} /> {/* Add a divider */}
            <Box sx={{ width: "100%", mx: "auto", mt: 3 }}>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                    <Label
                      value={`${plagiarismPercentage}%`}
                      position="center"
                      fill="#000"
                      fontSize={24}
                      fontWeight="bold"
                    />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>

        {highlightedLines.length > 0 && (
          <Card sx={{ mb: 3, boxShadow: 2 }}>
            <CardContent>
              <Typography variant="h6">
                Highlighted Plagiarized Lines:
              </Typography>
              <Divider sx={{ my: 2 }} /> {/* Add a divider */}
              <List sx={{ bgcolor: "#ffebee", p: 2 }}>
                {highlightedLines.map((line, index) => (
                  <ListItem
                    key={index}
                    sx={{ color: "#d32f2f", fontWeight: "bold" }}
                  >
                    {line}
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        )}

        {relatedLinks.length > 0 && (
          <Card sx={{ boxShadow: 2 }}>
            <CardContent>
              <Typography variant="h6">Related Sources:</Typography>
              <Divider sx={{ my: 2 }} /> {/* Add a divider */}
              <List sx={{ bgcolor: "#f5f5f5", p: 2 }}>
                {relatedLinks.map((link, index) => (
                  <ListItem key={index}>
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        textDecoration: "none",
                        color: "#1976d2",
                        fontWeight: "bold",
                        wordBreak: "break-all",
                      }}
                    >
                      {link}
                    </a>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        )}
      </Paper>
    </motion.div>
  );
};

export default ResultPage;
