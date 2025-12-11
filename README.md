# Content Examiner

A comprehensive web application for detecting plagiarism in documents and texts using advanced AI-powered tools. The application leverages machine learning models like RoBERTa and TF-IDF for accurate plagiarism detection, supports multiple file formats, and provides detailed reports with visualizations.

## Features

- **Plagiarism Detection**: Analyze single documents or text inputs for plagiarism against online sources.
- **Document Comparison**: Compare two documents to identify similarities and potential plagiarism.
- **Text Comparison**: Directly compare two text strings for plagiarism.
- **User Authentication**: Secure signup, signin, forgot password, and password reset functionality.
- **File Support**: Upload and analyze PDF, DOCX, and TXT files.
- **Detailed Reports**: View plagiarism percentage, highlighted plagiarized lines, pie chart visualization, and related sources.
- **Export Functionality**: Export results to PDF for easy sharing and record-keeping.
- **Web Search Integration**: Automatically search for related sources and potential matches online.
- **Responsive Design**: User-friendly interface built with Material-UI, optimized for desktop and mobile devices.

## Tech Stack

### Backend

- **Framework**: Flask (Python)
- **Database**: SQLite
- **AI/ML**: RoBERTa (via transformers), TF-IDF (scikit-learn), NLTK
- **File Processing**: PyPDF2, python-docx
- **Web Scraping**: requests, beautifulsoup4
- **Visualization**: matplotlib
- **Authentication**: JWT (PyJWT), Werkzeug
- **Other**: Flask-CORS, Flask-SQLAlchemy, python-dotenv

### Frontend

- **Framework**: React (with Vite)
- **UI Library**: Material-UI (@mui/material)
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Animations**: Framer Motion
- **Charts**: Recharts
- **PDF Export**: jsPDF, html2canvas
- **Icons**: Lucide React, React Icons
- **Styling**: Emotion (styled components)

## Installation

### Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Create a virtual environment:

   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Set up environment variables:

   - Create a `.env` file in the backend directory
   - Add your email credentials for password reset functionality:
     ```
     SENDER_EMAIL=your_email@gmail.com
     SENDER_PASSWORD=your_app_password
     ```
   - Note: For Gmail, use an App Password instead of your regular password.

5. Run the Flask app:
   ```bash
   python app.py
   ```
   The backend will start on `http://localhost:5000`.

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will start on `http://localhost:5173`.

## Usage

1. **Home Page**: Visit the home page to learn about the features and how the application works.

2. **Sign Up/Sign In**: Create an account or log in to access the plagiarism detection features.

3. **Plagiarism Detection**:

   - Navigate to "Check Plagiarism"
   - Enter text directly or upload a document (PDF, DOCX, TXT)
   - Click "Check Plagiarism" to analyze

4. **Compare Documents**:

   - Navigate to "Compare Documents"
   - Upload two documents to compare
   - Click "Compare" to see similarities

5. **Compare Texts**:

   - Navigate to "Compare Texts"
   - Enter two text strings to compare
   - View the plagiarism percentage and highlighted similarities

6. **Results Page**: View detailed results including:
   - Plagiarism percentage with pie chart
   - Highlighted plagiarized lines
   - Related sources from web search
   - Export to PDF option

## API Endpoints

### Authentication

- `POST /signup`: User registration
- `POST /signin`: User login
- `POST /forgot-password`: Request password reset
- `POST /verify-code`: Verify reset code
- `POST /update-password`: Update password

### Plagiarism Detection

- `POST /detect`: Detect plagiarism in two text strings
- `POST /single_document_plagiarism`: Detect plagiarism in a single uploaded document
- `POST /compare_documents`: Compare two uploaded documents

### Other

- `GET /search`: Perform web search for related content
- `GET /protected`: Protected route (requires authentication)

## Project Structure

```
content-examiner/
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── requirements.txt       # Python dependencies
│   ├── routes/
│   │   ├── routes.py          # API routes
│   │   └── __init__.py
│   ├── services/
│   │   ├── compare_documents.py    # Document comparison logic
│   │   ├── detect_plagiarism.py    # Text plagiarism detection
│   │   ├── single_document.py      # Single document analysis
│   │   └── __pycache__/
│   ├── auth/
│   │   └── auth_form.py        # Authentication functions
│   ├── db/
│   │   └── users.db            # SQLite database
│   ├── models/
│   │   └── RoBERTa.py          # RoBERTa model utilities
│   └── utils/
│       ├── generate_graph.py   # Graph generation
│       ├── search_query.py     # Search utilities
│       ├── text_cleaning.py    # Text preprocessing
│       ├── text_extract.py     # File text extraction
│       └── web_search.py       # Web search functionality
├── frontend/
│   ├── package.json            # Node dependencies
│   ├── vite.config.js          # Vite configuration
│   ├── index.html              # Main HTML file
│   ├── src/
│   │   ├── App.jsx             # Main React component
│   │   ├── main.jsx            # React entry point
│   │   ├── index.css           # Global styles
│   │   ├── components/         # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── PlagiarismDetection.jsx
│   │   │   ├── CompareDocuments.jsx
│   │   │   ├── CompareTexts.jsx
│   │   │   └── ForgotPassword.jsx
│   │   ├── pages/              # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── ResultPage.jsx
│   │   │   ├── AboutUsPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── ForgotPasswordPage.jsx
│   │   │   └── UpdatePasswordPage.jsx
│   │   ├── utils/
│   │   │   └── Loader.jsx      # Loading component
│   │   └── assets/             # Static assets
│   │       ├── images/
│   │       └── react.svg
│   ├── public/
│   │   └── vite.svg
│   └── README.md               # Frontend-specific README
└── README.md                   # Main project README (this file)
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- RoBERTa model by Facebook AI
- NLTK for natural language processing
- Material-UI for the beautiful UI components
- All contributors and open-source libraries used in this project
