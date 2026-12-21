export default function CareRecommendationCard({ result }) {
  const { species_key, confidence, care_guide } = result;
  const title = care_guide?.common_name || species_key;

  return (
    <section className="care-card">
      <div className="care-card__header">
        <div>
          <span className="eyebrow">Identified Species</span>
          <h2>{title}</h2>
          {care_guide?.scientific_name && (
            <p className="scientific-name">{care_guide.scientific_name}</p>
          )}
        </div>
        <div className="confidence-badge">
          <span>{confidence}%</span>
          <small>Match</small>
        </div>
      </div>

      <div className="confidence-bar">
        <div
          className="confidence-bar__fill"
          style={{ width: `${Math.min(100, Math.max(0, confidence))}%` }}
        />
      </div>

      {care_guide ? (
        <>
          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-label">Min Tank Size</span>
              <span className="stat-value">{care_guide.min_tank_liters} L</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Temperature</span>
              <span className="stat-value">{care_guide.temperature_c}</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">pH Range</span>
              <span className="stat-value">{care_guide.ph_range}</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Temperament</span>
              <span className="stat-value">{care_guide.temperament}</span>
            </div>
          </div>

          <div className="care-details">
            <div className="detail-row">
              <strong>Diet:</strong>
              <p>{care_guide.diet}</p>
            </div>
            <div className="detail-row">
              <strong>Tank Mates:</strong>
              <p>{care_guide.tank_mates}</p>
            </div>
            <div className="detail-row">
              <strong>Care Tips:</strong>
              <p>{care_guide.care_tips}</p>
            </div>
          </div>
        </>
      ) : (
        <p className="warning-banner">
          Species identified, but no care profile was found in fish_care.json for{" "}
          <strong>{species_key}</strong>.
        </p>
      )}
    </section>
  );
}