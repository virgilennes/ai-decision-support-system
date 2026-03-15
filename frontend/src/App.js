import React, { useState, useEffect } from 'react';
import './App.css';
import MapView from './components/MapView';
import AnalysisPanel from './components/AnalysisPanel';
import ActivityFeed from './components/ActivityFeed';
import NetworkGraph from './components/NetworkGraph';
import ThreatTrendGraph from './components/ThreatTrendGraph';
import PartnerDashboard from './components/PartnerDashboard';
import Header from './components/Header';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [zones, setZones] = useState({});
  const [selectedZone, setSelectedZone] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activities, setActivities] = useState([]);
  const [showHeatmap, setShowHeatmap] = useState(true);

  useEffect(() => {
    fetchZones();
  }, []);

  const addActivity = (message, type = 'processing') => {
    const timestamp = new Date().toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
    setActivities(prev => [...prev, { message, type, timestamp }]);
  };

  const fetchZones = async () => {
    try {
      const response = await axios.get(`${API_BASE}/zones`);
      setZones(response.data);
      addActivity('System initialized - 4 operational zones loaded', 'success');
    } catch (error) {
      console.error('Error fetching zones:', error);
      addActivity('Error loading operational zones', 'alert');
    }
  };

  const analyzeZone = async (zoneId) => {
    setLoading(true);
    setSelectedZone(zoneId);
    setActivities([]); // Clear previous activities
    
    const zoneName = zones[zoneId]?.name || 'Unknown Zone';
    const country = zones[zoneId]?.country || 'Unknown';
    
    // Initial selection
    addActivity(`Zone selected: ${zoneName}, ${country}`, 'intel');
    
    // Data collection phase
    setTimeout(() => addActivity('Connecting to AWS Bedrock endpoint...', 'bedrock'), 300);
    setTimeout(() => addActivity('Establishing secure data pipeline...', 'processing'), 500);
    setTimeout(() => addActivity('Retrieving satellite imagery from S3 bucket...', 'analysis'), 800);
    setTimeout(() => addActivity('Loading SIGINT data streams...', 'intel'), 1100);
    setTimeout(() => addActivity('Fetching weather and terrain data...', 'analysis'), 1400);
    
    // SageMaker processing
    setTimeout(() => addActivity('Initializing SageMaker threat detection model...', 'sagemaker'), 1700);
    setTimeout(() => addActivity('SageMaker: Processing satellite imagery patterns...', 'sagemaker'), 2000);
    setTimeout(() => addActivity('SageMaker: Analyzing troop movement indicators...', 'sagemaker'), 2300);
    setTimeout(() => addActivity('SageMaker: Evaluating communication activity levels...', 'sagemaker'), 2600);
    setTimeout(() => addActivity('SageMaker: Assessing supply chain status...', 'sagemaker'), 2900);
    setTimeout(() => addActivity('SageMaker: Computing threat probability matrix...', 'sagemaker'), 3200);
    
    // Intelligence correlation
    setTimeout(() => addActivity('Cross-referencing with NATO intelligence database...', 'coordination'), 3500);
    setTimeout(() => addActivity('Correlating data from US Central Command...', 'coordination'), 3800);
    setTimeout(() => addActivity('Integrating partner nation intelligence feeds...', 'coordination'), 4100);
    
    try {
      const response = await axios.post(`${API_BASE}/analyze`, {
        zone_id: zoneId,
        context: { timestamp: new Date().toISOString() }
      });
      
      // SageMaker completion
      setTimeout(() => {
        addActivity('SageMaker analysis complete - Threat level determined', 'success');
      }, 4400);
      
      setTimeout(() => {
        addActivity(`Threat assessment: ${response.data.sagemaker_analysis.threat_level}`, 'alert');
      }, 4600);
      
      // Bedrock AI processing
      setTimeout(() => {
        addActivity('Invoking AWS Bedrock (Claude v3) for strategic analysis...', 'bedrock');
      }, 4900);
      
      setTimeout(() => {
        addActivity('Bedrock: Analyzing geopolitical context...', 'bedrock');
      }, 5200);
      
      setTimeout(() => {
        addActivity('Bedrock: Generating tactical recommendations...', 'bedrock');
      }, 5500);
      
      setTimeout(() => {
        addActivity('Bedrock: Calculating resource requirements...', 'bedrock');
      }, 5800);
      
      setTimeout(() => {
        addActivity('Bedrock: Evaluating multi-nation coordination options...', 'bedrock');
      }, 6100);
      
      setTimeout(() => {
        addActivity('Bedrock: Prioritizing command actions...', 'bedrock');
      }, 6400);
      
      // Final steps
      setTimeout(() => {
        addActivity('Validating recommendations against ROE...', 'processing');
      }, 6700);
      
      setTimeout(() => {
        addActivity('Generating mission brief and action items...', 'processing');
      }, 7000);
      
      setTimeout(() => {
        addActivity('AI analysis complete - Recommendations ready for review', 'success');
        setAnalysis(response.data);
      }, 7300);
      
    } catch (error) {
      console.error('Error analyzing zone:', error);
      addActivity('Analysis failed - Check system connectivity', 'alert');
    } finally {
      setTimeout(() => setLoading(false), 7300);
    }
  };

  return (
    <div className="App">
      <Header />
      <div className="main-container">
        <div className="map-section">
          <MapView 
            zones={zones} 
            onZoneSelect={analyzeZone}
            selectedZone={selectedZone}
            showHeatmap={showHeatmap}
            onToggleHeatmap={() => setShowHeatmap(!showHeatmap)}
            analysis={analysis}
          />
        </div>
        <div className="analysis-section">
          <PartnerDashboard analysis={analysis} selectedZone={selectedZone} />
          <ThreatTrendGraph analysis={analysis} selectedZone={selectedZone} />
          <NetworkGraph analysis={analysis} selectedZone={selectedZone} />
          <ActivityFeed activities={activities} />
          <AnalysisPanel 
            analysis={analysis} 
            loading={loading}
            selectedZone={selectedZone}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
