import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import ThreatHeatmap from './ThreatHeatmap';
import './MapView.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

function MapView({ zones, onZoneSelect, selectedZone, showHeatmap, onToggleHeatmap, analysis }) {
  const center = [36.0, 70.0];

  return (
    <div className="map-container">
      <div className="map-overlay">
        <h2>Operational Theater - Central & South Asia</h2>
        <p>Click on zones to analyze with AI</p>
      </div>

      <div className="map-controls">
        <button 
          className={`control-btn ${showHeatmap ? 'active' : ''}`}
          onClick={onToggleHeatmap}
          title="Toggle Threat Heatmap"
        >
          <span className="control-icon">🔥</span>
          <span className="control-label">Threat Heatmap</span>
        </button>
      </div>

      <MapContainer 
        center={center} 
        zoom={5} 
        style={{ height: '100%', width: '100%' }}
        className="leaflet-map"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        
        <ThreatHeatmap 
          showHeatmap={showHeatmap} 
          selectedZone={selectedZone}
          zones={zones}
          analysis={analysis}
        />
        
        {Object.entries(zones).map(([id, zone]) => (
          <React.Fragment key={id}>
            <Circle
              center={[zone.lat, zone.lng]}
              radius={80000}
              pathOptions={{
                color: selectedZone === id ? '#ff9800' : '#2196f3',
                fillColor: selectedZone === id ? '#ff9800' : '#2196f3',
                fillOpacity: 0.2
              }}
            />
            <Marker 
              position={[zone.lat, zone.lng]}
              eventHandlers={{
                click: () => onZoneSelect(id)
              }}
            >
              <Popup>
                <div className="popup-content">
                  <h3>{zone.name}</h3>
                  <p>{zone.country}</p>
                  <button 
                    className="analyze-btn"
                    onClick={() => onZoneSelect(id)}
                  >
                    Analyze Zone
                  </button>
                </div>
              </Popup>
            </Marker>
          </React.Fragment>
        ))}
      </MapContainer>
    </div>
  );
}

export default MapView;
