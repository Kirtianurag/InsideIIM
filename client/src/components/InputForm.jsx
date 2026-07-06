import React, { useState } from 'react';
import { Search } from 'lucide-react';

const InputForm = ({ onSubmit, isLoading }) => {
  const [company, setCompany] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (company.trim()) {
      onSubmit(company);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto my-12 bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-all">
      <div className="p-8">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2 text-center">AI Investment Research</h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-8">Enter a company name to generate a comprehensive investment analysis.</p>
        
        <form onSubmit={handleSubmit} className="relative">
          <div className="relative flex items-center">
            <div className="absolute left-4 text-gray-400">
              <Search size={20} />
            </div>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Apple, Nvidia, Tesla..."
              disabled={isLoading}
              className="w-full pl-12 pr-32 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800 dark:text-white text-lg transition-all"
            />
            <button
              type="submit"
              disabled={isLoading || !company.trim()}
              className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Analyze
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InputForm;
