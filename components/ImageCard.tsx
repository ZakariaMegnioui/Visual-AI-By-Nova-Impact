import React from 'react';
import { GeneratedImage } from '../types';
import { DownloadIcon } from './icons';

interface ImageCardProps {
  image: GeneratedImage;
}

export const ImageCard: React.FC<ImageCardProps> = ({ image }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `${image.name.replace(/ /g, '_')}_JeSwitch.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all transform hover:-translate-y-1">
      <img src={image.url} alt={`Visuel généré pour ${image.name}`} className="w-full h-auto object-contain" />
      <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-4">
        <h3 className="text-white text-lg font-bold text-center">{image.name}</h3>
        <button
          onClick={handleDownload}
          className="mt-4 flex items-center gap-2 bg-orange-500 text-white font-semibold py-2 px-4 rounded-full hover:bg-orange-600 transition"
        >
          <DownloadIcon className="w-5 h-5" />
          Télécharger
        </button>
      </div>
    </div>
  );
};