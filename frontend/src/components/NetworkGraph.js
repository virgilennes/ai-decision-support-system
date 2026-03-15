import React, { useEffect, useRef, useState } from 'react';
import './NetworkGraph.css';

function NetworkGraph({ analysis, selectedZone }) {
  const canvasRef = useRef(null);
  const [nodes, setNodes] = useState([]);
  const [links, setLinks] = useState([]);
  const [isMinimized, setIsMinimized] = useState(false);
  const animationRef = useRef(null);

  useEffect(() => {
    if (!analysis || !selectedZone) {
      setNodes([]);
      setLinks([]);
      return;
    }

    const threatLevel = analysis.sagemaker_analysis.threat_level;
    
    // Define network nodes
    const networkNodes = [
      // Central node
      { id: 'zone', label: 'Target Zone', x: 0.5, y: 0.5, type: 'zone', size: 30 },
      
      // Data sources
      { id: 'satellite', label: 'Satellite\nImagery', x: 0.2, y: 0.15, type: 'source', size: 20 },
      { id: 'sigint', label: 'SIGINT', x: 0.8, y: 0.15, type: 'source', size: 20 },
      { id: 'humint', label: 'HUMINT', x: 0.15, y: 0.5, type: 'source', size: 20 },
      { id: 'weather', label: 'Weather\nData', x: 0.85, y: 0.5, type: 'source', size: 18 },
      
      // Processing nodes
      { id: 'sagemaker', label: 'SageMaker\nML Model', x: 0.3, y: 0.7, type: 'processor', size: 25 },
      { id: 'bedrock', label: 'Bedrock\nClaude AI', x: 0.7, y: 0.7, type: 'processor', size: 25 },
      
      // Partner nodes
      { id: 'nato', label: 'NATO\nIntel', x: 0.2, y: 0.85, type: 'partner', size: 18 },
      { id: 'centcom', label: 'US\nCENTCOM', x: 0.5, y: 0.9, type: 'partner', size: 18 },
      { id: 'local', label: 'Local\nForces', x: 0.8, y: 0.85, type: 'partner', size: 18 },
    ];

    // Define connections
    const networkLinks = [
      // Sources to zone
      { from: 'satellite', to: 'zone', strength: 0.9 },
      { from: 'sigint', to: 'zone', strength: 0.85 },
      { from: 'humint', to: 'zone', strength: 0.7 },
      { from: 'weather', to: 'zone', strength: 0.6 },
      
      // Zone to processors
      { from: 'zone', to: 'sagemaker', strength: 1.0 },
      { from: 'zone', to: 'bedrock', strength: 1.0 },
      
      // Partners to processors
      { from: 'nato', to: 'sagemaker', strength: 0.75 },
      { from: 'centcom', to: 'bedrock', strength: 0.8 },
      { from: 'local', to: 'sagemaker', strength: 0.65 },
      
      // Cross connections
      { from: 'sagemaker', to: 'bedrock', strength: 0.95 },
    ];

    setNodes(networkNodes);
    setLinks(networkLinks);
  }, [analysis, selectedZone]);

  useEffect(() => {
    if (!canvasRef.current || nodes.length === 0 || isMinimized) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    let animationFrame = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      animationFrame++;

      // Draw links with animation
      links.forEach((link, index) => {
        const fromNode = nodes.find(n => n.id === link.from);
        const toNode = nodes.find(n => n.id === link.to);
        
        if (!fromNode || !toNode) return;

        const x1 = fromNode.x * width;
        const y1 = fromNode.y * height;
        const x2 = toNode.x * width;
        const y2 = toNode.y * height;

        // Animated data flow
        const flowProgress = ((animationFrame + index * 10) % 60) / 60;
        const flowX = x1 + (x2 - x1) * flowProgress;
        const flowY = y1 + (y2 - y1) * flowProgress;

        // Draw connection line
        ctx.strokeStyle = `rgba(33, 150, 243, ${link.strength * 0.4})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Draw animated data packet
        ctx.fillStyle = `rgba(76, 175, 80, ${link.strength})`;
        ctx.beginPath();
        ctx.arc(flowX, flowY, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw nodes
      nodes.forEach(node => {
        const x = node.x * width;
        const y = node.y * height;
        const pulse = 1 + Math.sin(animationFrame * 0.05) * 0.1;

        // Node glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, node.size * pulse);
        
        if (node.type === 'zone') {
          gradient.addColorStop(0, 'rgba(255, 152, 0, 0.8)');
          gradient.addColorStop(1, 'rgba(255, 152, 0, 0)');
        } else if (node.type === 'processor') {
          gradient.addColorStop(0, 'rgba(156, 39, 176, 0.8)');
          gradient.addColorStop(1, 'rgba(156, 39, 176, 0)');
        } else if (node.type === 'partner') {
          gradient.addColorStop(0, 'rgba(76, 175, 80, 0.8)');
          gradient.addColorStop(1, 'rgba(76, 175, 80, 0)');
        } else {
          gradient.addColorStop(0, 'rgba(33, 150, 243, 0.8)');
          gradient.addColorStop(1, 'rgba(33, 150, 243, 0)');
        }

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, node.size * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Node circle
        ctx.fillStyle = node.type === 'zone' ? '#ff9800' : 
                        node.type === 'processor' ? '#9c27b0' :
                        node.type === 'partner' ? '#4caf50' : '#2196f3';
        ctx.beginPath();
        ctx.arc(x, y, node.size * 0.6, 0, Math.PI * 2);
        ctx.fill();

        // Node border
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Node label
        ctx.fillStyle = '#fff';
        ctx.font = '11px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const lines = node.label.split('\n');
        lines.forEach((line, i) => {
          ctx.fillText(line, x, y + node.size + 15 + (i * 12));
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [nodes, links, isMinimized]);

  if (!analysis || !selectedZone) {
    return (
      <div className="network-graph">
        <div className="graph-header">
          <span className="graph-icon">🔗</span>
          <h3>Intelligence Network</h3>
        </div>
        <div className="graph-empty">
          <p>Select a zone to view intelligence network</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`network-graph ${isMinimized ? 'minimized' : ''}`}>
      <div className="graph-header">
        <span className="graph-icon">🔗</span>
        <h3>Intelligence Network Graph</h3>
        <span className="graph-status">Live Data Flow</span>
        <button 
          className="minimize-btn"
          onClick={() => setIsMinimized(!isMinimized)}
          title={isMinimized ? 'Expand' : 'Minimize'}
        >
          {isMinimized ? '▲' : '▼'}
        </button>
      </div>
      {!isMinimized && (
        <>
          <div className="graph-legend">
            <div className="legend-item">
              <span className="legend-dot source"></span>
              <span>Data Sources</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot processor"></span>
              <span>AI Processing</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot partner"></span>
              <span>Partners</span>
            </div>
          </div>
          <canvas 
            ref={canvasRef} 
            width={600} 
            height={400}
            className="network-canvas"
          />
        </>
      )}
    </div>
  );
}

export default NetworkGraph;
