
import React, { useState } from 'react';
import OnboardingFlow from './components/OnboardingFlow';
import Dashboard from './components/Dashboard';
import { ViewMode, OnboardingData } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>(ViewMode.ONBOARDING);
  const [data, setData] = useState<OnboardingData>({
    website: '',
    brandInfo: '',
    region: 'Spain',
    language: 'Spanish (es)',
    themes: [],
    plan: 'Growth'
  });

  const handleCompleteOnboarding = (finalData: OnboardingData) => {
    setData(finalData);
    setView(ViewMode.DASHBOARD);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {view === ViewMode.ONBOARDING ? (
        <OnboardingFlow onComplete={handleCompleteOnboarding} />
      ) : (
        <Dashboard initialBrand={data.website || 'Nike'} />
      )}
    </div>
  );
};

export default App;
