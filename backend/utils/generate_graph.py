import matplotlib
matplotlib.use("Agg")  # Use Agg backend to avoid GUI issues
import matplotlib.pyplot as plt
import io
import base64

def generate_graph(plagiarism_percentage, bert_similarity):
    """Generate and return a graph displaying plagiarism percentage and BERT similarity as a base64 string."""
    fig, ax = plt.subplots()
    ax.bar(
        ["Cosine Similarity", "BERT Similarity"],
        [plagiarism_percentage, bert_similarity],
        color=["#4CAF50", "#FFC107"],
    )
    ax.set_ylabel("Similarity (%)")
    ax.set_title("Plagiarism Comparison")

    # Convert the graph to PNG and then to base64
    img_stream = io.BytesIO()
    plt.savefig(img_stream, format="png")
    img_stream.seek(0)
    img_base64 = base64.b64encode(img_stream.read()).decode("utf-8")
    plt.close(fig)

    return img_base64
