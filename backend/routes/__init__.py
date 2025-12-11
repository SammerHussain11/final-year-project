from flask import jsonify, request

def all_routes(app):
    # Define your routes here
    @app.route('/')
    def home():
        return jsonify({"message": "Welcome to Plagiarism Detector API"})
    
    # Add other routes as needed
