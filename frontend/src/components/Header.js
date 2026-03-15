import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">⚡</div>
        <h1>C2 AI Decision Support System</h1>
      </div>
      <div className="header-right">
        <div className="status-badge">
          <span className="status-dot"></span>
          <span>AWS Bedrock</span>
        </div>
        <div className="status-badge">
          <span className="status-dot"></span>
          <span>SageMaker</span>
        </div>
        <div className="region-badge">Central & South Asia</div>
      </div>
    </header>
  );
}

export default Header;
