from flask import request, jsonify
from utils.text_extract import extract_text_from_document
from models.RoBERTa import roberta_sentence_embedding
from utils.generate_graph import generate_graph
from utils.text_cleaning import clean_text
from utils.web_search import web_search  # Add this import
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import nltk

def compare_documents():
    """Compare two uploaded documents for plagiarism and return results."""
    if request.method == "POST":
        file1 = request.files.get("file1")
        file2 = request.files.get("file2")
        if not file1 or not file2:
            return jsonify({"error": "Please upload both documents."}), 400

        # Extract text from uploaded files
        text1 = extract_text_from_document(file1)
        text2 = extract_text_from_document(file2)

        if not text1 or not text2:
            return jsonify({"error": "Failed to extract text from the documents."}), 400

        # Clean and tokenize text
        text1 = clean_text(text1)
        text2 = clean_text(text2)

        # TF-IDF Vectorizer and Cosine Similarity
        vectorizer = TfidfVectorizer()
        vectors = vectorizer.fit_transform([text1, text2])
        cosine_sim = cosine_similarity(vectors[0:1], vectors[1:2]).flatten()[0]

        # BERT Similarity
        bert_embed1 = roberta_sentence_embedding(text1)
        bert_embed2 = roberta_sentence_embedding(text2)
        bert_similarity = cosine_similarity(
            bert_embed1.unsqueeze(0), bert_embed2.unsqueeze(0)
        ).flatten()[0]

        # Final Plagiarism Percentage
        plagiarism_percentage = (cosine_sim + bert_similarity) / 2 * 100

        # Generate Graph
        graph_img = generate_graph(plagiarism_percentage, bert_similarity)

        # Highlight plagiarized lines
        text1_lines = nltk.sent_tokenize(text1)
        text2_lines = nltk.sent_tokenize(text2)
        highlighted_lines = []
        for line1 in text1_lines:
            line1_embed = roberta_sentence_embedding(line1)
            for line2 in text2_lines:
                line2_embed = roberta_sentence_embedding(line2)
                similarity = cosine_similarity(
                    line1_embed.unsqueeze(0), line2_embed.unsqueeze(0)
                ).flatten()[0]
                if similarity > 0.7:  # Threshold for plagiarism
                    highlighted_lines.append(line1)
                    break

        # Web search for resources (using document text)
        search_results = web_search(text1)  

        result = {
            "plagiarism_percentage": round(plagiarism_percentage, 2),
            "highlighted_lines": highlighted_lines,
            "graph":  graph_img,
            "search_results": search_results,  # Include search results in the response
        }
    
    return jsonify(result)
