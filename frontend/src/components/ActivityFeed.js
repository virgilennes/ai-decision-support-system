import React, { useEffect, useRef, useState } from 'react';
import './ActivityFeed.css';

function ActivityFeed({ activities }) {
  const feedRef = useRef(null);
  const containerRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const [height, setHeight] = useState(300);
  const [isResizing, setIsResizing] = useState(false);

  useEffect(() => {
    if (feedRef.current && !isMinimized) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [activities, isMinimized]);

  const handleMouseDown = (e) => {
    setIsResizing(true);
    e.preventDefault();
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing) return;
      
      const container = containerRef.current;
      if (!container) return;
      
      const rect = container.getBoundingClientRect();
      const newHeight = e.clientY - rect.top;
      
      if (newHeight >= 150 && newHeight <= 600) {
        setHeight(newHeight);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const getIcon = (type) => {
    const icons = {
      'bedrock': '🧠',
      'sagemaker': '🤖',
      'analysis': '📊',
      'intel': '🔍',
      'coordination': '🤝',
      'alert': '⚠️',
      'success': '✓',
      'processing': '⟳'
    };
    return icons[type] || '•';
  };

  const getTypeClass = (type) => {
    if (type === 'bedrock') return 'bedrock';
    if (type === 'sagemaker') return 'sagemaker';
    if (type === 'alert') return 'alert';
    if (type === 'success') return 'success';
    return 'default';
  };

  return (
    <div 
      className={`activity-feed ${isMinimized ? 'minimized' : ''}`}
      ref={containerRef}
      style={{ height: isMinimized ? 'auto' : `${height}px` }}
    >
      <div className="feed-header">
        <span className="feed-icon">📡</span>
        <h3>Live Activity Feed</h3>
        <span className="live-indicator">
          <span className="live-dot"></span>
          LIVE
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
        <>
          <div className="feed-content" ref={feedRef}>
            {activities.length === 0 ? (
              <div className="feed-empty">
                <p>Awaiting operational data...</p>
              </div>
            ) : (
              activities.map((activity, index) => (
                <div key={index} className={`feed-item ${getTypeClass(activity.type)}`}>
                  <span className="feed-item-icon">{getIcon(activity.type)}</span>
                  <div className="feed-item-content">
                    <span className="feed-item-text">{activity.message}</span>
                    <span className="feed-item-time">{activity.timestamp}</span>
                  </div>
                </div>
              ))
            )}
          </div>
          <div 
            className="resize-handle"
            onMouseDown={handleMouseDown}
          >
            <div className="resize-indicator">⋮</div>
          </div>
        </>
      )}
    </div>
  );
}

export default ActivityFeed;
