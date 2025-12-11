from flask import request, jsonify
from utils.web_search import web_search

def search():
    """Search the web for plagiarism using a query."""
    query = request.args.get("query", "")
    if query:
        links = web_search(query)
        return jsonify({"links": links})
    return jsonify({"links": []})
