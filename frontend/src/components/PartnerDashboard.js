import React, { useState, useEffect } from 'react';
import './PartnerDashboard.css';

function PartnerDashboard({ analysis, selectedZone }) {
  const [isMinimized, setIsMinimized] = useState(false);
  const [partnerData, setPartnerData] = useState([]);

  useEffect(() => {
    if (!analysis || !selectedZone) {
      setPartnerData([]);
      return;
    }

    const threatLevel = analysis.sagemaker_analysis.threat_level;
    
    // Define partner nations with their contributions
    const partners = [
      {
        id: 'usa',
        name: 'United States',
        flag: '🇺🇸',
        status: 'active',
        contributions: [
          { type: 'Intelligence', level: 95 },
          { type: 'Air Support', level: 85 },
          { type: 'Logistics', level: 90 }
        ],
        personnel: 2500,
        assets: ['3 UAV Units', '2 Fighter Squadrons', 'SIGINT Station']
      },
      {
        id: 'nato',
        name: 'NATO Command',
        flag: '🏴',
        status: 'active',
        contributions: [
          { type: 'Intelligence', level: 88 },
          { type: 'Coordination', level: 92 },
          { type: 'Training', level: 80 }
        ],
        personnel: 1200,
        assets: ['Command Center', 'Intel Fusion Cell', 'Liaison Teams']
      },
      {
        id: 'uk',
        name: 'United Kingdom',
        flag: '🇬🇧',
        status: 'active',
        contributions: [
          { type: 'Intelligence', level: 82 },
          { type: 'Special Forces', level: 90 },
          { type: 'Cyber Defense', level: 85 }
        ],
        personnel: 800,
        assets: ['SAS Team', 'Cyber Unit', 'Intel Officers']
      },
      {
        id: 'france',
        name: 'France',
        flag: '🇫🇷',
        status: 'active',
        contributions: [
          { type: 'Intelligence', level: 75 },
          { type: 'Ground Forces', level: 70 },
          { type: 'Medical Support', level: 88 }
        ],
        personnel: 600,
        assets: ['Infantry Battalion', 'Field Hospital', 'Recon Unit']
      },
      {
        id: 'germany',
        name: 'Germany',
        flag: '🇩🇪',
        status: 'active',
        contributions: [
          { type: 'Logistics', level: 92 },
          { type: 'Engineering', level: 85 },
          { type: 'Medical Support', level: 80 }
        ],
        personnel: 500,
        assets: ['Engineer Company', 'Supply Chain', 'Medical Team']
      },
      {
        id: 'local',
        name: 'Local Forces',
        flag: '🏳️',
        status: threatLevel === 'CRITICAL' ? 'limited' : 'active',
        contributions: [
          { type: 'Ground Intel', level: 65 },
          { type: 'Local Knowledge', level: 95 },
          { type: 'Security', level: 60 }
        ],
        personnel: 3000,
        assets: ['Border Guards', 'Police Units', 'Militia']
      }
    ];

    setPartnerData(partners);
  }, [analysis, selectedZone]);

  if (!analysis || !selectedZone) {
    return (
      <div className="partner-dashboard">
        <div className="dashboard-header">
          <span className="dashboard-icon">🤝</span>
          <h3>Partner Nation Dashboard</h3>
        </div>
        <div className="dashboard-empty">
          <p>Select a zone to view partner contributions</p>
        </div>
      </div>
    );
  }

  const totalPersonnel = partnerData.reduce((sum, p) => sum + p.personnel, 0);
  const activePartners = partnerData.filter(p => p.status === 'active').length;

  return (
    <div className={`partner-dashboard ${isMinimized ? 'minimized' : ''}`}>
      <div className="dashboard-header">
        <span className="dashboard-icon">🤝</span>
        <h3>Partner Nation Dashboard</h3>
        <div className="dashboard-stats">
          <span className="stat-badge">
            <span className="stat-value">{activePartners}</span>
            <span className="stat-label">Active</span>
          </span>
          <span className="stat-badge">
            <span className="stat-value">{totalPersonnel.toLocaleString()}</span>
            <span className="stat-label">Personnel</span>
          </span>
        </div>
        <button 
          className="minimize-btn"
          onClick={() => setIsMinimized(!isMinimized)}
          title={isMinimized ? 'Expand' : 'Minimize'}
        >
          {isMinimized ? '▲' : '▼'}
        </button>
      </div>
      
      {!isMinimized && (
        <div className="dashboard-content">
          <div className="partners-grid">
            {partnerData.map(partner => (
              <div key={partner.id} className={`partner-card ${partner.status}`}>
                <div className="partner-header">
                  <span className="partner-flag">{partner.flag}</span>
                  <div className="partner-info">
                    <h4>{partner.name}</h4>
                    <span className={`status-indicator ${partner.status}`}>
                      {partner.status === 'active' ? '● Active' : '◐ Limited'}
                    </span>
                  </div>
                </div>
                
                <div className="partner-contributions">
                  {partner.contributions.map((contrib, idx) => (
                    <div key={idx} className="contribution">
                      <div className="contrib-header">
                        <span className="contrib-type">{contrib.type}</span>
                        <span className="contrib-value">{contrib.level}%</span>
                      </div>
                      <div className="contrib-bar">
                        <div 
                          className="contrib-fill"
                          style={{ 
                            width: `${contrib.level}%`,
                            background: contrib.level > 80 ? '#4caf50' : contrib.level > 60 ? '#ff9800' : '#f44336'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="partner-details">
                  <div className="detail-item">
                    <span className="detail-icon">👥</span>
                    <span className="detail-text">{partner.personnel.toLocaleString()} personnel</span>
                  </div>
                  <div className="assets-list">
                    {partner.assets.map((asset, idx) => (
                      <span key={idx} className="asset-tag">{asset}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default PartnerDashboard;
