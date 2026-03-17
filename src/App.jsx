import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import DataUpload from './components/DataUpload';
import ChatBot from './components/ChatBot';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [ingestedText, setIngestedText] = useState('');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'ingestion':
        return <DataUpload setIngestedText={setIngestedText} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container" style={{ display: 'flex', height: '100vh', width: '100vw' }}>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderContent()}
      </Layout>
      <ChatBot ingestedText={ingestedText} />
    </div>
  );
}

export default App;
