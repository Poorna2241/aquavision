import React, { useEffect, useState } from "react";
import ImageDropzone from "./components/ImageDropzone";
import CareRecommendationCard from "./components/CareRecommendationCard";
import Icon from "./components/Icon";
import "./App.css";

const API_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

export default function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!preview) return undefined;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  const handleFileSelect = (selectedFile) => {
    if (loading) return;
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError("");
  };

  const handleClear = () => {
    if (loading) return;
    setFile(null);
    setPreview("");
    setResult(null);
    setError("");
  };

  const handleAnalyze = async () => {
    if (!file || loading) return;
    setLoading(true);
    setError("");
    setResult(null);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`${API_URL}/predict`, { method: "POST", body: formData });
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(typeof errData.detail === "string" ? errData.detail : `Server error (${response.status})`);
      }
      setResult(await response.json());
    } catch (err) {
      setError(err instanceof TypeError
        ? "Could not connect to AquaVision. Make sure your FastAPI backend is running, then try again."
        : err.message || "Something went wrong while analyzing the photo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell" id="top">
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#top" aria-label="AquaVision home">
            <span className="brand-icon"><Icon name="fish" size={24}/></span>
            <span>Aqua<span className="brand-accent">Vision</span></span>
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#identifier" className="nav-active"><Icon name="scan" size={17}/> Fish identifier</a>
            <a href="#how-it-works"><Icon name="info" size={17}/> How it works</a>
          </nav>
          <a className="nav-help" href="#how-it-works" aria-label="How it works"><Icon name="info" size={20}/></a>
        </div>
      </header>

      <main className="app-container">
        <section className="hero">
          <div className="hero-copy">
            <span className="hero-kicker"><Icon name="spark" size={15}/> DEEP LEARNING-BASED FISH IDENTIFICATION</span>
            <h1>Know your fish.<br/><span>Care with confidence.</span></h1>
            <p>Identify your aquarium fish from a photo and discover the care it needs to thrive.</p>
            <a className="hero-link" href="#identifier">Identify a fish <Icon name="arrow" size={17}/></a>
          </div>
        </section>

        <section className="workspace" id="identifier" aria-labelledby="workspace-title">
          <div className="section-heading">
            <div>
              <h2 id="workspace-title">Fish identification</h2>
              <p>Upload a clear photo to get a species match and personalized care guide.</p>
            </div>
          </div>

          <div className={`workspace-grid ${result?.identified ? "workspace-grid--result" : ""}`}>
            <section className="panel upload-panel" aria-labelledby="upload-title">
              <div className="panel-heading">
                <div className="panel-icon"><Icon name="camera" size={22}/></div>
                <div><h3 id="upload-title">Upload a photo</h3><p>Select an image of your fish.</p></div>
              </div>
              <ImageDropzone preview={preview} file={file} onFileSelect={handleFileSelect} onClear={handleClear} disabled={loading}/>
              <button className="btn btn-primary analyze-button" onClick={handleAnalyze} disabled={!file || loading}>
                {loading ? <span className="spinner" aria-hidden="true"/> : <Icon name="scan" size={21}/>}
                {loading ? "Analyzing fish..." : "Identify fish"}
                {!loading && <Icon name="arrow" className="button-arrow" size={19}/>}
              </button>
              <div className="photo-tip"><Icon name="light" size={19}/><p><strong>For the best match</strong><br/>Use a well-lit photo with one fish clearly in focus.</p></div>
            </section>

            <section className="panel results-panel" aria-labelledby="results-title" aria-busy={loading}>
              <div className="panel-heading">
                <div className="panel-icon result-icon"><Icon name="book" size={22}/></div>
                <div><h3 id="results-title">Identification &amp; care</h3><p>Your species profile and aquarium essentials.</p></div>
              </div>
              <div className="results-content" aria-live="polite">
                {loading ? (
                  <div className="result-state loading-state">
                    <div className="state-orb"><Icon name="scan" size={36}/><span className="orbit-spinner"/></div>
                    <h4>Analyzing your image</h4><p>Looking for the closest species match. This may take a moment.</p>
                  </div>
                ) : error ? (
                  <div className="result-state error-state" role="alert">
                    <div className="state-orb"><Icon name="warning" size={32}/></div>
                    <h4>Unable to analyze</h4><p>{error}</p>
                    <button type="button" className="btn btn-secondary" onClick={handleAnalyze} disabled={!file}><Icon name="refresh" size={17}/> Try again</button>
                  </div>
                ) : result && !result.identified ? (
                  <div className="result-state warning-state">
                    <div className="state-orb"><Icon name="info" size={35}/></div>
                    <h4>Couldn't identify confidently</h4>
                    {result.confidence != null && <span className="warning-confidence">{result.confidence}% confidence</span>}
                    <p>{result.message || "Try a sharper image of the fish from a different angle."}</p>
                  </div>
                ) : result?.identified ? (
                  <CareRecommendationCard result={result} preview={preview}/>
                ) : (
                  <div className="result-state">
                    <div className="state-orb empty-orb"><Icon name="fish" size={42}/></div>
                    <h4>Ready when you are</h4>
                    <p>Your fish identification and care recommendations will appear here after analysis.</p>
                    <div className="result-features">
                      <span><Icon name="check" size={16}/> Species match</span>
                      <span><Icon name="check" size={16}/> Water parameters</span>
                      <span><Icon name="check" size={16}/> Care guide</span>
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <h2>How it works</h2>
          <div className="how-grid">
            <div className="how-item"><span className="how-icon"><Icon name="image" size={23}/></span><div><h3>Upload a fish photo</h3><p>Choose a clear image from your device.</p></div></div>
            <div className="how-item"><span className="how-icon"><Icon name="scan" size={23}/></span><div><h3>Trained DL model identifies the species</h3><p>Our model analyzes the image for a match.</p></div></div>
            <div className="how-item"><span className="how-icon"><Icon name="book" size={23}/></span><div><h3>Explore the care guide</h3><p>See tank requirements, diet and care tips.</p></div></div>
          </div>
        </section>
      </main>

      <footer className="footer"><div><a href="#top" className="footer-brand"><Icon name="fish" size={19}/> AquaVision</a><span>Aquarium Fish Identification using Deep Learning</span><a href="#identifier">Back to identifier <Icon name="arrow" size={15}/></a></div></footer>
    </div>
  );
}
