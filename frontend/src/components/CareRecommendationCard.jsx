import React from "react";
import Icon from "./Icon";

const displayValue = (value, suffix = "") => {
  if (value === undefined || value === null || value === "") return "Not provided";
  return `${Array.isArray(value) ? value.join(" – ") : value}${suffix}`;
};

export default function CareRecommendationCard({ result, preview }) {
  const { species_key, confidence, care_guide } = result;
  const title = care_guide?.common_name || species_key || "Unknown species";
  const match = Number(confidence);
  const validConfidence = confidence != null && Number.isFinite(match);
  const percent = validConfidence ? Math.min(100, Math.max(0, match)) : 0;

  const stats = care_guide ? [
    { icon: "tank", tone: "blue", label: "Minimum tank size", value: displayValue(care_guide.min_tank_liters, " L") },
    { icon: "thermometer", tone: "orange", label: "Temperature", value: displayValue(care_guide.temperature_c) },
    { icon: "droplet", tone: "teal", label: "pH range", value: displayValue(care_guide.ph_range) },
    { icon: "heart", tone: "purple", label: "Temperament", value: displayValue(care_guide.temperament) },
  ] : [];

  const details = care_guide ? [
    { icon: "food", label: "Diet", value: care_guide.diet },
    { icon: "group", label: "Tank mates", value: care_guide.tank_mates },
    { icon: "light", label: "Care tips", value: care_guide.care_tips },
  ] : [];

  return (
    <div className="care-card">
      <div className="species-summary">
        {preview && <img className="species-photo" src={preview} alt="Your uploaded fish"/>}
        <div className="species-info">
          <span className="identification-label"><Icon name="check" size={14}/> Species identified</span>
          <h4>{title}</h4>
          {care_guide?.scientific_name && <p className="scientific-name">{care_guide.scientific_name}</p>}
        </div>
      </div>
      {validConfidence && (
        <div className="confidence-block">
          <div className="confidence-label"><span>Model confidence</span><strong>{confidence}%</strong></div>
          <div className="confidence-bar" role="progressbar" aria-label="Model confidence" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><div style={{width: `${percent}%`}}/></div>
        </div>
      )}
      {care_guide ? (
        <>
          <h5 className="care-section-title">Aquarium essentials</h5>
          <div className="stats-grid">
            {stats.map(({icon, tone, label, value}) => <div className="stat-box" key={label}><span className={`stat-icon ${tone}`}><Icon name={icon} size={20}/></span><div><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong></div></div>)}
          </div>
          <h5 className="care-section-title">Care recommendations</h5>
          <div className="care-details">
            {details.map(({icon, label, value}) => <div className="detail-row" key={label}><span className="detail-icon"><Icon name={icon} size={19}/></span><div><strong>{label}</strong><p>{displayValue(value)}</p></div></div>)}
          </div>
        </>
      ) : (
        <div className="care-warning"><Icon name="info" size={20}/><p>Species identified, but no care profile is currently available for <strong>{species_key}</strong>.</p></div>
      )}
      <p className="result-note"><Icon name="info" size={16}/> Sometimes these predictions can be wrong. Verify species and care requirements before changing your aquarium.</p>
    </div>
  );
}
