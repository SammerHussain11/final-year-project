import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import PlagiarismDetection from "./components/PlagiarismDetection";
import CompareDocuments from "./components/CompareDocuments";
import CompareTexts from "./components/CompareTexts";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ResultPage from "./pages/ResultPage";
import AboutUsPage from "./pages/AboutUsPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import UpdatePasswordPage from "./pages/UpdatePasswordPage";

function App() {
  const isAuthenticated = !!localStorage.getItem("token");

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/check-plagiarism"
              element={<ProtectedRoute component={PlagiarismDetection} />}
            />
            <Route
              path="/compare-texts"
              element={<ProtectedRoute component={CompareTexts} />}
            />
            <Route
              path="/compare-documents"
              element={<ProtectedRoute component={CompareDocuments} />}
            />
            <Route
              path="/results"
              element={<ProtectedRoute component={ResultPage} />}
            />
            <Route
              path="/aboutus"
              element={<ProtectedRoute component={AboutUsPage} />}
            />
            <Route path="/signup" element={<LoginPage />} />
            <Route path="/signin" element={<LoginPage />} />
            <Route
              path="/forgot-password"
              element={<ForgotPasswordPage />}
            />{" "}
            {/* Add route */}
            <Route
              path="/update-password"
              element={<UpdatePasswordPage />}
            />{" "}
            {/* Add route */}
          </Routes>
        </main>
        <FooterWrapper />
      </div>
    </Router>
  );
}

function ProtectedRoute({ component: Component }) {
  const isAuthenticated = !!localStorage.getItem("token");
  const location = useLocation();
  return isAuthenticated ? (
    <Component />
  ) : (
    <Navigate to="/signin" state={{ from: location }} />
  );
}

function FooterWrapper() {
  const location = useLocation();
  return (
    (location.pathname === "/" || location.pathname === "/aboutus") && (
      <Footer />
    )
  );
}

export default App;
