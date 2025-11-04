import React, { useRef, useState } from 'react';
import { BrandInfo, BrandColor } from '../types';
import { UploadIcon, LogoPlaceholderIcon } from './icons';
import { ColorManageModal } from './ColorManageModal';

interface BrandKitProps {
  brandInfo: BrandInfo;
  onLogoChange: (logoBase64: string | null) => void;
  onColorsChange: (colors: BrandColor[]) => void;
}

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = error => reject(error);
    });
};

export const BrandKit: React.FC<BrandKitProps> = ({ brandInfo, onLogoChange, onColorsChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const base64 = await fileToBase64(file);
        onLogoChange(base64);
      } catch (error) {
        console.error("Error converting file to base64:", error);
        onLogoChange(null);
      }
    }
  };
  
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
        2. Brand Kit
      </h3>
      <div className="space-y-4 p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
        <div className="flex items-center gap-4">
            <div className="w-24 h-16 bg-gray-200 dark:bg-gray-600 rounded-md flex items-center justify-center p-1">
               {brandInfo.logo ? (
                <img src={`data:image/png;base64,${brandInfo.logo}`} alt="Logo" className="max-w-full max-h-full object-contain" />
               ) : (
                <LogoPlaceholderIcon className="w-10 h-10 text-gray-400" />
               )}
            </div>
            <div className="flex-1">
                <p className="font-semibold text-gray-800 dark:text-gray-200">Logo</p>
                <button
                    onClick={handleUploadClick}
                    className="text-sm text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1"
                >
                    <UploadIcon className="w-4 h-4" />
                    {brandInfo.logo ? 'Changer le logo' : 'Importer un logo'}
                </button>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/png,image/jpeg"
                />
            </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="font-semibold text-gray-800 dark:text-gray-200">Couleurs</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1 text-sm text-orange-600 dark:text-orange-400 hover:text-orange-800 dark:hover:text-orange-300 transition"
            >
              Gérer
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {brandInfo.colors.map((color, index) => (
              <div
                key={index}
                className="w-6 h-6 rounded-full border border-gray-300 shadow-sm"
                style={{ backgroundColor: color.hex }}
                title={color.hex}
              ></div>
            ))}
            {brandInfo.colors.length === 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400">Aucune couleur</p>
            )}
          </div>
        </div>

        <ColorManageModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          colors={brandInfo.colors}
          onColorsChange={onColorsChange}
        />
      </div>
    </div>
  );
};