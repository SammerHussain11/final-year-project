from flask import Flask
from flask_cors import CORS  # type: ignore
import nltk
from routes.routes import routes  # Ensure the correct path for import

# Download necessary NLTK data
nltk.download("punkt")

# Initialize Flask app
app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "http://localhost:5173"}})  # Allow requests from frontend origin

# Register routes
app.register_blueprint(routes)

if __name__ == "__main__":
    app.run(debug=True, port=5000)  # Explicitly define the port
