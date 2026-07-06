import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, ShieldAlert, CheckCircle, AlertTriangle } from 'lucide-react';
import SourcesList from './SourcesList';

const ResultCard = ({ result }) => {
  const [showPositives, setShowPositives] = useState(true);
  const [showRisks, setShowRisks] = useState(true);

  if (!result) return null;

  const isInvest = result.decision === 'INVEST';

  return (
    <div className="w-full max-w-4xl mx-auto my-8 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
      
      {/* Header section */}
      <div className={`p-8 border-b ${isInvest ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">{result.company}</h2>
          <div className="flex flex-col items-end">
            <span className={`px-6 py-2 rounded-full text-lg font-bold shadow-sm ${
              isInvest ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-red-100 text-red-800 border border-red-200'
            }`}>
              {result.decision}
            </span>
            <span className="text-sm mt-2 text-gray-500 font-medium">
              Confidence: <span className="uppercase">{result.confidence}</span>
            </span>
          </div>
        </div>
        
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">Summary</h3>
          <p className="text-gray-800 dark:text-gray-200 leading-relaxed text-lg">{result.summary}</p>
        </div>
      </div>

      <div className="p-8">
        
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Key Factors</h3>
          <p className="text-gray-700 dark:text-gray-300 italic p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700">
            {result.reasoning.key_factors}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Positives */}
          <div className="bg-green-50 dark:bg-green-900/10 rounded-2xl border border-green-100 dark:border-green-800/30 overflow-hidden">
            <button 
              className="w-full p-4 flex justify-between items-center bg-green-100/50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors"
              onClick={() => setShowPositives(!showPositives)}
            >
              <div className="flex items-center text-green-800 dark:text-green-400 font-bold text-lg">
                <CheckCircle className="mr-2" size={20} /> Positives
              </div>
              {showPositives ? <ChevronUp className="text-green-800 dark:text-green-400" /> : <ChevronDown className="text-green-800 dark:text-green-400" />}
            </button>
            {showPositives && (
              <div className="p-4">
                <ul className="space-y-3">
                  {result.reasoning.positives.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">•</span>
                      <span className="text-gray-700 dark:text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Risks */}
          <div className="bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-800/30 overflow-hidden">
            <button 
              className="w-full p-4 flex justify-between items-center bg-red-100/50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
              onClick={() => setShowRisks(!showRisks)}
            >
              <div className="flex items-center text-red-800 dark:text-red-400 font-bold text-lg">
                <ShieldAlert className="mr-2" size={20} /> Risks
              </div>
              {showRisks ? <ChevronUp className="text-red-800 dark:text-red-400" /> : <ChevronDown className="text-red-800 dark:text-red-400" />}
            </button>
            {showRisks && (
              <div className="p-4">
                <ul className="space-y-3">
                  {result.reasoning.risks.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-red-500 mr-2 mt-1">•</span>
                      <span className="text-gray-700 dark:text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <SourcesList sources={result.sources_used} />
        
      </div>
    </div>
  );
};

export default ResultCard;
