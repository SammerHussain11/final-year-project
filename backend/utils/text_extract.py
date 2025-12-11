from PyPDF2 import PdfReader # type: ignore
from docx import Document # type: ignore

def extract_text_from_document(file):
    """Extract text from PDF or Word documents."""
    text = ""
    try:
        # Check file extension
        if file.filename.endswith(".pdf"):
            reader = PdfReader(file)
            for page in reader.pages:
                text += page.extract_text()
        elif file.filename.endswith(".docx"):
            doc = Document(file)
            text = "\n".join([para.text for para in doc.paragraphs])
        else:
            raise ValueError("Unsupported file format.")
    except Exception as e:
        print(f"Error reading document: {e}")
    return text
