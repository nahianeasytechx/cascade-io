import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const AccordionItem = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 dark:border-gray-700 last:border-0 bg-lightNavy to-white dark:bg-gray-800/50 mb-2 rounded-lg overflow-hidden shadow-sm dark:shadow-none transition-colors duration-300">
      <button
        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
          <span className="text-cyan-700 dark:text-brandCyan font-bold text-xl">•</span> {title}
        </span>
        {isOpen ? (
          <Minus className="w-5 h-5 text-cyan-700 dark:text-brandCyan flex-shrink-0" />
        ) : (
          <Plus className="w-5 h-5 text-cyan-700 dark:text-brandCyan flex-shrink-0" />
        )}
      </button>

      {isOpen && (
        <div className="px-6 pb-4 pt-0 text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
          <div className="pt-3">{children}</div>
        </div>
      )}
    </div>
  );
};

export default AccordionItem;
