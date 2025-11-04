
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 mt-8 border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto py-6 px-4 text-center text-gray-500 dark:text-gray-400">
        <p>&copy; {new Date().getFullYear()} JeSwitch.fr - Propulsé par Gemini AI. Tous droits réservés.</p>
      </div>
    </footer>
  );
};
