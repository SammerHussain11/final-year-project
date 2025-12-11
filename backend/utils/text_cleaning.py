import re

def clean_text(text):
    """Clean and tokenize the input text by removing punctuation, extra spaces, and converting to lowercase."""
    text = re.sub(r"[^\w\s]", "", text)  # Remove punctuation
    text = re.sub(r"\s+", " ", text)  # Remove extra spaces
    text = text.lower().strip()  # Convert to lowercase and strip leading/trailing spaces
    return text
