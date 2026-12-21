import { useState } from "react";
import ImageDropzone from "./components/ImageDropzone";
import CareRecommendationCard from "./components/CareRecommendationCard";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError("");
  };

  const handleClear = () => {
    setFile(null);
    setPreview("");
    setResult(null);
    setError("");
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.detail || `Server error (${response.status})`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        err.message || "Could not connect to the AquaVision backend. Is FastAPI running on port 8000?"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>AquaVision</h1>
        <p>Upload a photo of an aquarium fish to identify the species and view its care guide.</p>
      </header>

      <ImageDropzone
        preview={preview}
        onFileSelect={handleFileSelect}
        onClear={handleClear}
        disabled={loading}
      />

      <div className="action-bar">
        <button
          className="btn btn-primary"
          onClick={handleAnalyze}
          disabled={!file || loading}
        >
          {loading ? "Analyzing Fish..." : "Identify & Get Care Guide"}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {result && !result.identified && (
        <div className="alert alert-warning">
          <strong>Low Confidence ({result.confidence}%):</strong> {result.message}
        </div>
      )}

      {result && result.identified && <CareRecommendationCard result={result} />}
    </main>
  );
}