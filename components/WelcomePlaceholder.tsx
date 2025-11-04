import React from 'react';
import { GenerateIcon } from './icons';

export const WelcomePlaceholder: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400 p-8">
       <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/50 dark:to-amber-900/50 rounded-full flex items-center justify-center mb-6">
         <GenerateIcon className="w-12 h-12 text-orange-500 dark:text-orange-400" />
       </div>
      <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-200">Prêt à créer ?</h2>
      <p className="mt-2 max-w-md mx-auto">
        Utilisez le panneau de gauche pour décrire votre visuel, choisir vos formats, et lancer la magie de l'IA pour générer des images prêtes à être publiées !
      </p>
    </div>
  );
};