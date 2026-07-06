import React from 'react';
import { ExternalLink, Link2 } from 'lucide-react';

const SourcesList = ({ sources }) => {
  if (!sources || sources.length === 0) return null;

  // Deduplicate sources just in case
  const uniqueSources = [...new Set(sources)];

  return (
    <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
        <Link2 className="mr-2 text-indigo-500" size={20} /> Sources Referenced
      </h3>
      <ul className="space-y-2">
        {uniqueSources.map((url, idx) => (
          <li key={idx}>
            <a 
              href={url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg p-3 border border-gray-100 dark:border-gray-700"
            >
              <ExternalLink className="mr-3 text-gray-400 group-hover:text-indigo-500 flex-shrink-0" size={18} />
              <span className="truncate">{url}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SourcesList;
