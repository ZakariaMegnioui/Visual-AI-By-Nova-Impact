import React from 'react';
import logo from '../logo.png';

export const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <a href="/" className="flex items-center gap-3">
               <img src={logo} alt="JeSwitch.fr Logo" className="h-9 w-auto" />
            </a>
          </div>
          <h1 className="hidden md:block text-xl font-semibold text-gray-600 dark:text-gray-300">Générateur de Visuels Sociaux IA</h1>
        </div>
      </div>
    </header>
  );
};