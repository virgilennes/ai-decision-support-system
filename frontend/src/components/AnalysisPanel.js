import React from 'react';
import './AnalysisPanel.css';

function AnalysisPanel({ analysis, loading, selectedZone }) {
  if (!selectedZone) {
    return (
      <div className="analysis-panel">
        <div className="empty-state">
          <div className="empty-icon">🎯</div>
          <h2>Select an Operational Zone</h2>
          <p>Click on a zone marker to analyze with AI-powered decision support</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="analysis-panel">
        <div className="loading-state">
          <div className="spinner"></div>
          <h3>Analyzing Operational Data...</h3>
          <div className="loading-steps">
            <div className="step">✓ SageMaker: Processing threat indicators</div>
            <div className="step active">⟳ Bedrock: Generating recommendations</div>
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  const { zone, sagemaker_analysis, bedrock_recommendations } = analysis;
  const threat = sagemaker_analysis.threat_level;
  const threatColor = {
    'LOW': '#4caf50',
    'MEDIUM': '#ff9800',
    'HIGH': '#ff5722',
    'CRITICAL': '#d32f2f'
  }[threat];

  return (
    <div className="analysis-panel">
      <div className="zone-header">
        <h2>{zone.name}</h2>
        <span className="country-tag">{zone.country}</span>
      </div>

      <div className="section sagemaker-section">
        <div className="section-header">
          <span className="icon">🤖</span>
          <h3>SageMaker Threat Analysis</h3>
        </div>
        <div className="threat-badge" style={{ background: `${threatColor}22`, border: `2px solid ${threatColor}` }}>
          <span className="threat-level" style={{ color: threatColor }}>{threat}</span>
          <span className="confidence">{(sagemaker_analysis.confidence * 100).toFixed(0)}% confidence</span>
        </div>
        <div className="factors">
          {Object.entries(sagemaker_analysis.factors).map(([key, value]) => (
            <div key={key} className="factor">
              <div className="factor-label">{key.replace(/_/g, ' ')}</div>
              <div className="factor-bar">
                <div className="factor-fill" style={{ width: `${value}%`, background: value > 70 ? '#ff5722' : value > 40 ? '#ff9800' : '#4caf50' }}></div>
              </div>
              <div className="factor-value">{value}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section bedrock-section">
        <div className="section-header">
          <span className="icon">🧠</span>
          <h3>Bedrock AI Recommendations</h3>
        </div>
        <div className="ai-analysis">
          {bedrock_recommendations.analysis}
        </div>
        <div className="recommendations">
          {bedrock_recommendations.recommendations.map((rec, idx) => (
            <div key={idx} className="recommendation-card">
              <div className="rec-header">
                <span className="priority">Priority {rec.priority}</span>
                <span className="timeline">{rec.timeline}</span>
              </div>
              <h4>{rec.action}</h4>
              <div className="rec-details">
                <div className="detail-group">
                  <strong>Resources:</strong>
                  <ul>
                    {rec.resources.map((r, i) => <li key={i}>{r}</li>)}
                  </ul>
                </div>
                <div className="detail-group">
                  <strong>Coordination:</strong>
                  <div className="coordination-tags">
                    {rec.coordination.map((c, i) => (
                      <span key={i} className="coord-tag">{c}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="model-info">
        <span>🔧 {sagemaker_analysis.model}</span>
        <span>🔧 {bedrock_recommendations.model}</span>
      </div>
    </div>
  );
}

export default AnalysisPanel;
