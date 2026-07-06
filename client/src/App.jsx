import React, { useState } from 'react';
import InputForm from './components/InputForm';
import LoadingSteps from './components/LoadingSteps';
import ResultCard from './components/ResultCard';
import { performResearch } from './api';
import { AlertCircle } from 'lucide-react';

function App() {
  const [appState, setAppState] = useState('idle'); // idle, loading, success, error
  const [currentStep, setCurrentStep] = useState(null);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleResearch = (companyName) => {
    setAppState('loading');
    setCurrentStep('research');
    setCompletedSteps([]);
    setResult(null);
    setErrorMsg('');

    performResearch(
      companyName,
      (progressData) => {
        // When a step completes, we mark it complete and set the next one.
        setCompletedSteps(prev => [...new Set([...prev, progressData.step])]);
        
        // Define flow
        if (progressData.step === 'research') setCurrentStep('fundamentals');
        else if (progressData.step === 'fundamentals') setCurrentStep('risk');
        else if (progressData.step === 'risk') setCurrentStep('final');
      },
      (finalData) => {
        setCompletedSteps(prev => [...new Set([...prev, 'final'])]);
        setResult(finalData);
        setAppState('success');
      },
      (error) => {
        setErrorMsg(error);
        setAppState('error');
      }
    );
  };

  return (
    <div className="min-h-screen p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <header className="text-center py-8">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600 mb-4">
            AlphaResearch AI
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Autonomous Investment Research Agent
          </p>
        </header>

        <InputForm onSubmit={handleResearch} isLoading={appState === 'loading'} />

        {appState === 'loading' && (
          <LoadingSteps currentStep={currentStep} completedSteps={completedSteps} />
        )}

        {appState === 'error' && (
          <div className="w-full max-w-xl mx-auto bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30 rounded-2xl p-6 flex items-start">
            <AlertCircle className="text-red-500 mr-4 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="text-red-800 dark:text-red-400 font-bold text-lg mb-1">Analysis Failed</h3>
              <p className="text-red-700 dark:text-red-300">{errorMsg}</p>
            </div>
          </div>
        )}

        {appState === 'success' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
             <ResultCard result={result} />
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
