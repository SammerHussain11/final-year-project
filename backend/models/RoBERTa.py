import torch  # type: ignore
from transformers import RobertaTokenizer, RobertaModel

# Load RoBERTa tokenizer and model
tokenizer = RobertaTokenizer.from_pretrained("roberta-base")
model = RobertaModel.from_pretrained("roberta-base")
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)
model.eval()  # Set model to evaluation mode

def roberta_sentence_embedding(text):
    """Generate RoBERTa embeddings for a sentence or list of sentences."""
    # Support both single sentence and batch
    if isinstance(text, str):
        text = [text]
    
    inputs = tokenizer(
        text, return_tensors="pt", truncation=True, padding=True, max_length=512
    ).to(device)
    
    with torch.no_grad():
        outputs = model(**inputs)
    
    # Mean Pooling over tokens
    sentence_embeddings = torch.mean(outputs.last_hidden_state, dim=1)
    
    return sentence_embeddings.cpu().squeeze()
