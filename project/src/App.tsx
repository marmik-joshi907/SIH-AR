import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import ARTourInterface from './components/ARTourInterface';
import HeritageSites from './components/HeritageSites';
import NavigationBar from './components/NavigationBar';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'sites' | 'ar-tour'>('landing');
  const [selectedSite, setSelectedSite] = useState<string | null>(null);

  const handleViewChange = (view: 'landing' | 'sites' | 'ar-tour') => {
    setCurrentView(view);
  };

  const handleSiteSelect = (siteId: string) => {
    setSelectedSite(siteId);
    setCurrentView('ar-tour');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      <NavigationBar currentView={currentView} onViewChange={handleViewChange} />
      
      <div className="transition-all duration-500 ease-in-out">
        {currentView === 'landing' && <LandingPage onViewChange={handleViewChange} />}
        {currentView === 'sites' && <HeritageSites onSiteSelect={handleSiteSelect} />}
        {currentView === 'ar-tour' && <ARTourInterface selectedSite={selectedSite} />}
      </div>
    </div>
  );
}

export default App;