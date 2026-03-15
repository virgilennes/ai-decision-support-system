import React, { useEffect, useState } from 'react';
import { Circle } from 'react-leaflet';

function ThreatHeatmap({ showHeatmap, selectedZone, zones, analysis }) {
  const [heatmapData, setHeatmapData] = useState([]);
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    if (!showHeatmap || !selectedZone || !analysis) {
      setHeatmapData([]);
      setAnimationPhase(0);
      return;
    }

    const zone = zones[selectedZone];
    if (!zone) return;

    const threatLevel = analysis.sagemaker_analysis.threat_level;
    
    // Generate heatmap points around the selected zone
    const generateHeatmapPoints = () => {
      const points = [];
      const baseIntensity = {
        'CRITICAL': 0.9,
        'HIGH': 0.7,
        'MEDIUM': 0.5,
        'LOW': 0.3
      }[threatLevel] || 0.3;

      // Center point (selected zone)
      points.push({
        lat: zone.lat,
        lng: zone.lng,
        intensity: baseIntensity,
        radius: 60000
      });

      // Generate surrounding threat points
      const numPoints = threatLevel === 'CRITICAL' ? 8 : threatLevel === 'HIGH' ? 6 : 4;
      
      for (let i = 0; i < numPoints; i++) {
        const angle = (Math.PI * 2 * i) / numPoints;
        const distance = 0.8 + Math.random() * 0.4; // 0.8 to 1.2 degrees
        const intensityVariation = 0.7 + Math.random() * 0.3;
        
        points.push({
          lat: zone.lat + Math.cos(angle) * distance,
          lng: zone.lng + Math.sin(angle) * distance,
          intensity: baseIntensity * intensityVariation,
          radius: 40000 + Math.random() * 20000
        });
      }

      return points;
    };

    setHeatmapData(generateHeatmapPoints());

    // Animate the heatmap pulsing
    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 60);
    }, 100);

    return () => clearInterval(interval);
  }, [showHeatmap, selectedZone, zones, analysis]);

  if (!showHeatmap || heatmapData.length === 0) return null;

  const getPulseScale = () => {
    return 1 + Math.sin(animationPhase * 0.1) * 0.15;
  };

  const getColor = (intensity) => {
    if (intensity > 0.7) return '#d32f2f';
    if (intensity > 0.5) return '#f44336';
    if (intensity > 0.3) return '#ff9800';
    return '#ffc107';
  };

  return (
    <>
      {heatmapData.map((point, index) => {
        const pulseScale = getPulseScale();
        const opacity = point.intensity * (0.3 + Math.sin(animationPhase * 0.1 + index) * 0.1);
        
        return (
          <Circle
            key={`heatmap-${index}`}
            center={[point.lat, point.lng]}
            radius={point.radius * pulseScale}
            pathOptions={{
              color: getColor(point.intensity),
              fillColor: getColor(point.intensity),
              fillOpacity: opacity,
              weight: 0,
              className: 'heatmap-circle'
            }}
          />
        );
      })}
    </>
  );
}

export default ThreatHeatmap;
