import requests

def web_search(query):
    """
    Use the Google Custom Search JSON API to search for content on the web.
    
    Args:
        query (str): The search query string.
    
    Returns:
        list: A list of URLs from the search results.
    """
    api_key = "AIzaSyA0eIyxbSoxnbK2f3otPEIwFeskqy_5CLM"
    se_id = "26e43413f6c91457a"
    base_url = "https://www.googleapis.com/customsearch/v1"

    try:
        # Construct the search API request URL
        params = {
            "q": query,
            "key": api_key,
            "cx": se_id,
        }
        response = requests.get(base_url, params=params)
        response.raise_for_status()  # Raise an error for bad HTTP status codes
        data = response.json()

        # Extract URLs from the search results
        links = [item["link"] for item in data.get("items", [])]
        return links

    except requests.exceptions.RequestException as e:
        print(f"Error fetching search results: {e}")
        return []
    except KeyError:
        print("Error processing the search results.")
        return []
