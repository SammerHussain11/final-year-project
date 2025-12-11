from flask import request, jsonify
from utils.text_extract import extract_text_from_document
from models.RoBERTa import roberta_sentence_embedding
from utils.generate_graph import generate_graph
from utils.web_search import web_search
from utils.text_cleaning import clean_text
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import nltk

def single_document_plagiarism():
    """Detect plagiarism in a single document."""
    file = request.files.get("document")
    if not file:
        return jsonify({"error": "Please upload a document."}), 400

    # Extract text from uploaded document
    text = extract_text_from_document(file)
    if not text:
        return jsonify({"error": "Failed to extract text from the document."}), 400

    # Clean and tokenize the text
    cleaned_text = clean_text(text)

    # Perform TF-IDF Vectorization and Cosine Similarity (against web search results)
    vectorizer = TfidfVectorizer()
    vectors = vectorizer.fit_transform([cleaned_text])
    cosine_sim = cosine_similarity(vectors, vectors).flatten()[0]

    # Generate BERT embeddings
    bert_embed = roberta_sentence_embedding(cleaned_text)

    # Final Plagiarism Percentage
    plagiarism_percentage = cosine_sim * 100

    # Generate Graph
    graph_img = generate_graph(
        plagiarism_percentage, 0
    )  # BERT similarity not used for single document

    # Highlight plagiarized lines
    highlighted_lines = []
    lines = nltk.sent_tokenize(cleaned_text)

    for line in lines:
        line_embed = roberta_sentence_embedding(line)
        similarity = cosine_similarity(
            bert_embed.unsqueeze(0), line_embed.unsqueeze(0)
        ).flatten()[0]
        if similarity > 0.7:  # Threshold for plagiarism
            highlighted_lines.append(line)

    # Web search for resources (using document text)
    search_results = web_search(cleaned_text)  

    result = {
        "plagiarism_percentage": round(plagiarism_percentage, 2),
        "highlighted_lines": highlighted_lines,
        "search_results": search_results,
        "graph":  graph_img,
    }
    return jsonify(result)
