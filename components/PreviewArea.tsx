import React from 'react';
import { GeneratedImage, SocialFormat } from '../types';
import { ImageCard } from './ImageCard';
import { WelcomePlaceholder } from './WelcomePlaceholder';
import { LoadingSpinner } from './LoadingSpinner';

interface PreviewAreaProps {
  isLoading: boolean;
  images: GeneratedImage[];
  error: string | null;
  selectedFormats: SocialFormat[];
}

export const PreviewArea: React.FC<PreviewAreaProps> = ({ isLoading, images, error, selectedFormats }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-pulse">
          {selectedFormats.map(format => (
            <div key={format.id} className="aspect-[4/5] bg-white dark:bg-gray-800 rounded-xl shadow-md flex flex-col items-center justify-center p-4">
              <LoadingSpinner />
              <p className="mt-4 font-semibold text-gray-700 dark:text-gray-300">{format.name}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{format.width} x {format.height}</p>
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-8">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <h3 className="mt-4 text-xl font-bold text-red-800 dark:text-red-200">Erreur de Génération</h3>
          <p className="mt-2 text-center text-red-600 dark:text-red-300">{error}</p>
        </div>
      );
    }
    
    if (images.length > 0) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {images.map((image) => (
            <ImageCard key={image.id} image={image} />
          ))}
        </div>
      );
    }

    return <WelcomePlaceholder />;
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900/50 p-6 rounded-2xl shadow-inner h-full min-h-[600px]">
      {renderContent()}
    </div>
  );
};