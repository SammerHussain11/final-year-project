from flask import Blueprint, jsonify
from flask_cors import CORS  # type: ignore
from flask_jwt_extended import jwt_required # type: ignore
from services.compare_documents import compare_documents
from services.detect_plagiarism import detect_plagiarism
from utils.search_query import search
from services.single_document import single_document_plagiarism
from auth.auth_form import signup, signin, forgot_password, verify_code, update_password  # Corrected import path

# Create a Blueprint for cleaner organization
routes = Blueprint("routes", __name__)
CORS(routes)  # Enable CORS for the Blueprint

# Define routes
routes.add_url_rule('/compare_documents', 'compare_documents', compare_documents, methods=['GET', 'POST'])
routes.add_url_rule('/detect', 'detect_plagiarism', detect_plagiarism, methods=['POST'])
routes.add_url_rule('/search', 'search', search, methods=['GET'])
routes.add_url_rule('/single_document_plagiarism', 'single_document_plagiarism', single_document_plagiarism, methods=['POST'])

# Signup Route
routes.add_url_rule("/signup", "signup", signup, methods=["POST"])

# Signin Route
routes.add_url_rule("/signin", "signin", signin, methods=["POST"])

# Forgot Password Route
routes.add_url_rule("/forgot-password", "forgot_password", forgot_password, methods=["POST"])

# Verify Code Route
routes.add_url_rule("/verify-code", "verify_code", verify_code, methods=["POST"])

# Update Password Route
routes.add_url_rule("/update-password", "update_password", update_password, methods=["POST"])

# Protected Route (For Testing Auth)
@routes.route("/protected", methods=["GET"])
@jwt_required()
def protected():
    return jsonify({"message": "Access granted"}), 200
