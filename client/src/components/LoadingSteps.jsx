import React from 'react';
import { CheckCircle2, Circle, Loader2 } from 'lucide-react';

const STEPS = [
  { id: 'research', label: 'Gathering Information' },
  { id: 'fundamentals', label: 'Analyzing Fundamentals' },
  { id: 'risk', label: 'Evaluating Risks' },
  { id: 'final', label: 'Synthesizing Final Decision' }
];

const LoadingSteps = ({ currentStep, completedSteps }) => {
  return (
    <div className="w-full max-w-xl mx-auto my-8 bg-white dark:bg-gray-800 rounded-2xl shadow p-8 border border-gray-100 dark:border-gray-700">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-6">Research in Progress...</h3>
      <div className="space-y-6">
        {STEPS.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id);
          const isCurrent = currentStep === step.id;
          const isPending = !isCompleted && !isCurrent;

          return (
            <div key={step.id} className="flex items-center">
              <div className="flex-shrink-0 mr-4">
                {isCompleted ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                ) : isCurrent ? (
                  <Loader2 className="w-6 h-6 text-indigo-500 animate-spin" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-300 dark:text-gray-600" />
                )}
              </div>
              <div className={`text-lg font-medium ${isCompleted ? 'text-gray-900 dark:text-white' : isCurrent ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 dark:text-gray-500'}`}>
                {step.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LoadingSteps;
