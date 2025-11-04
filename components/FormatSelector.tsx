import React from 'react';
import { SocialFormat } from '../types';

interface FormatSelectorProps {
  formats: SocialFormat[];
  selected: string[];
  onSelectionChange: (selected: string[]) => void;
}

export const FormatSelector: React.FC<FormatSelectorProps> = ({ formats, selected, onSelectionChange }) => {
  const handleToggle = (id: string) => {
    const newSelection = selected.includes(id)
      ? selected.filter(formatId => formatId !== id)
      : [...selected, id];
    onSelectionChange(newSelection);
  };

  const selectAll = () => onSelectionChange(formats.map(f => f.id));
  const deselectAll = () => onSelectionChange([]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <button onClick={selectAll} className="text-sm font-medium text-orange-600 hover:text-orange-800 dark:text-orange-400 dark:hover:text-orange-300">
          Tout Sél.
        </button>
        <button onClick={deselectAll} className="text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
          Tout Désél.
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {formats.map(format => {
          const isSelected = selected.includes(format.id);
          const Icon = format.icon;
          return (
            <button
              key={format.id}
              onClick={() => handleToggle(format.id)}
              className={`p-3 rounded-lg border-2 text-left transition-all ${
                isSelected
                  ? 'bg-orange-50 border-orange-500 dark:bg-orange-900/50 dark:border-orange-500'
                  : 'bg-gray-100 border-gray-200 hover:border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:hover:border-gray-500'
              }`}
            >
              <div className="flex items-center gap-2">
                 <Icon className={`w-5 h-5 ${isSelected ? 'text-orange-600 dark:text-orange-400' : 'text-gray-500 dark:text-gray-400'}`} />
                 <span className={`font-semibold text-sm ${isSelected ? 'text-orange-800 dark:text-orange-200' : 'text-gray-700 dark:text-gray-300'}`}>
                    {format.name}
                 </span>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 ml-7">{format.description}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};