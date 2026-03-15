import React, { useEffect, useRef, useState } from 'react';
import './ThreatTrendGraph.css';

function ThreatTrendGraph({ analysis, selectedZone }) {
  const canvasRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const [historicalData, setHistoricalData] = useState([]);

  useEffect(() => {
    if (!analysis || !selectedZone) {
      setHistoricalData([]);
      return;
    }

    const currentThreatLevel = analysis.sagemaker_analysis.threat_level;
    const threatValues = {
      'LOW': 25,
      'MEDIUM': 50,
      'HIGH': 75,
      'CRITICAL': 95
    };

    // Generate simulated historical data (last 30 days)
    const generateHistoricalData = () => {
      const data = [];
      const currentValue = threatValues[currentThreatLevel] || 50;
      
      for (let i = 30; i >= 0; i--) {
        const daysAgo = i;
        const date = new Date();
        date.setDate(date.getDate() - daysAgo);
        
        // Create realistic trend leading to current value
        let value;
        if (i === 0) {
          value = currentValue;
        } else {
          // Gradual increase/decrease with some randomness
          const progress = (30 - i) / 30;
          const baseValue = 40 + (currentValue - 40) * progress;
          const noise = (Math.random() - 0.5) * 15;
          value = Math.max(10, Math.min(100, baseValue + noise));
        }

        data.push({
          date: date,
          value: value,
          label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        });
      }
      
      return data;
    };

    setHistoricalData(generateHistoricalData());
  }, [analysis, selectedZone]);

  useEffect(() => {
    if (!canvasRef.current || historicalData.length === 0 || isMinimized) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Padding
    const padding = { top: 30, right: 30, bottom: 50, left: 60 };
    const graphWidth = width - padding.left - padding.right;
    const graphHeight = height - padding.top - padding.bottom;

    // Draw background grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;

    // Horizontal grid lines
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (graphHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(padding.left + graphWidth, y);
      ctx.stroke();

      // Y-axis labels
      const value = 100 - (i * 25);
      ctx.fillStyle = '#b0bec5';
      ctx.font = '11px Arial';
      ctx.textAlign = 'right';
      ctx.fillText(value, padding.left - 10, y + 4);
    }

    // Draw threat zones
    const zones = [
      { start: 0, end: 25, color: 'rgba(76, 175, 80, 0.1)', label: 'LOW' },
      { start: 25, end: 50, color: 'rgba(255, 193, 7, 0.1)', label: 'MEDIUM' },
      { start: 50, end: 75, color: 'rgba(255, 87, 34, 0.1)', label: 'HIGH' },
      { start: 75, end: 100, color: 'rgba(244, 67, 54, 0.1)', label: 'CRITICAL' }
    ];

    zones.forEach(zone => {
      const y1 = padding.top + graphHeight * (1 - zone.end / 100);
      const y2 = padding.top + graphHeight * (1 - zone.start / 100);
      ctx.fillStyle = zone.color;
      ctx.fillRect(padding.left, y1, graphWidth, y2 - y1);
    });

    // Draw trend line
    ctx.strokeStyle = '#2196f3';
    ctx.lineWidth = 3;
    ctx.beginPath();

    historicalData.forEach((point, index) => {
      const x = padding.left + (graphWidth / (historicalData.length - 1)) * index;
      const y = padding.top + graphHeight * (1 - point.value / 100);

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Draw gradient fill under line
    const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + graphHeight);
    gradient.addColorStop(0, 'rgba(33, 150, 243, 0.3)');
    gradient.addColorStop(1, 'rgba(33, 150, 243, 0)');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top + graphHeight);

    historicalData.forEach((point, index) => {
      const x = padding.left + (graphWidth / (historicalData.length - 1)) * index;
      const y = padding.top + graphHeight * (1 - point.value / 100);
      ctx.lineTo(x, y);
    });

    ctx.lineTo(padding.left + graphWidth, padding.top + graphHeight);
    ctx.closePath();
    ctx.fill();

    // Draw data points
    historicalData.forEach((point, index) => {
      const x = padding.left + (graphWidth / (historicalData.length - 1)) * index;
      const y = padding.top + graphHeight * (1 - point.value / 100);

      // Point circle
      ctx.fillStyle = '#2196f3';
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Highlight current point
      if (index === historicalData.length - 1) {
        ctx.fillStyle = 'rgba(255, 152, 0, 0.3)';
        ctx.beginPath();
        ctx.arc(x, y, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ff9800';
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();

        // Current value label
        ctx.fillStyle = '#ff9800';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(Math.round(point.value), x, y - 20);
      }
    });

    // Draw X-axis labels (show every 5th day)
    ctx.fillStyle = '#b0bec5';
    ctx.font = '10px Arial';
    ctx.textAlign = 'center';

    historicalData.forEach((point, index) => {
      if (index % 5 === 0 || index === historicalData.length - 1) {
        const x = padding.left + (graphWidth / (historicalData.length - 1)) * index;
        const y = padding.top + graphHeight + 20;
        ctx.fillText(point.label, x, y);
      }
    });

    // Draw axis labels
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Threat Level Over Time (30 Days)', width / 2, 20);

    ctx.save();
    ctx.translate(15, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Threat Level', 0, 0);
    ctx.restore();

  }, [historicalData, isMinimized]);

  if (!analysis || !selectedZone) {
    return (
      <div className="threat-trend-graph">
        <div className="graph-header">
          <span className="graph-icon">📈</span>
          <h3>Threat Trend Analysis</h3>
        </div>
        <div className="graph-empty">
          <p>Select a zone to view threat trends</p>
        </div>
      </div>
    );
  }

  const currentThreat = analysis.sagemaker_analysis.threat_level;
  const getThreatColor = (level) => {
    const colors = {
      'LOW': '#4caf50',
      'MEDIUM': '#ff9800',
      'HIGH': '#ff5722',
      'CRITICAL': '#d32f2f'
    };
    return colors[level] || '#2196f3';
  };

  return (
    <div className={`threat-trend-graph ${isMinimized ? 'minimized' : ''}`}>
      <div className="graph-header">
        <span className="graph-icon">📈</span>
        <h3>Threat Trend Analysis</h3>
        <span className="current-threat" style={{ background: `${getThreatColor(currentThreat)}22`, border: `1px solid ${getThreatColor(currentThreat)}`, color: getThreatColor(currentThreat) }}>
          Current: {currentThreat}
        </span>
        <button 
          className="minimize-btn"
          onClick={() => setIsMinimized(!isMinimized)}
          title={isMinimized ? 'Expand' : 'Minimize'}
        >
          {isMinimized ? '▲' : '▼'}
        </button>
      </div>
      {!isMinimized && (
        <div className="graph-content">
          <canvas 
            ref={canvasRef} 
            width={600} 
            height={300}
            className="trend-canvas"
          />
          <div className="graph-legend">
            <div className="legend-item">
              <span className="legend-box low"></span>
              <span>Low (0-25)</span>
            </div>
            <div className="legend-item">
              <span className="legend-box medium"></span>
              <span>Medium (25-50)</span>
            </div>
            <div className="legend-item">
              <span className="legend-box high"></span>
              <span>High (50-75)</span>
            </div>
            <div className="legend-item">
              <span className="legend-box critical"></span>
              <span>Critical (75-100)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ThreatTrendGraph;
