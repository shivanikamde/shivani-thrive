import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/onboarding/LandingPage';
import WelcomeScreen from './components/onboarding/WelcomeScreen';
import InteractiveSetup from './components/onboarding/InteractiveSetup';
import DummyDashboard from './components/dashboard/DummyDashboard';
import CareerPathRecommender from './components/career/CareerPathRecommender';
import './styles/onboarding.css';

function App() {
  const [onboardingData, setOnboardingData] = useState({
    status: '',
    passion: '',
    answers: {},
    resume: null,
    linkedinConnected: false
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/welcome" element={<WelcomeScreen />} />
        <Route 
          path="/setup" 
          element={<InteractiveSetup onboardingData={onboardingData} setOnboardingData={setOnboardingData} />} 
        />
        <Route 
          path="/dashboard" 
          element={<DummyDashboard data={onboardingData} />} 
        />
        <Route 
          path="/career-path" 
          element={<CareerPathRecommender />} 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
