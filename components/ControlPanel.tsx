import React, { useState } from 'react';
import { SocialFormat, BrandInfo, BrandColor } from '../types';
import { SOCIAL_FORMATS, SCENARIOS } from '../constants';
import { FormatSelector } from './FormatSelector';
import { BrandKit } from './BrandKit';
import { GenerateIcon } from './icons';

interface ControlPanelProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  selectedFormats: string[];
  setSelectedFormats: (formats: string[]) => void;
  brandKit: BrandInfo;
  onLogoChange: (logo: string | null) => void;
  onColorsChange: (colors: BrandColor[]) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  prompt,
  setPrompt,
  selectedFormats,
  setSelectedFormats,
  brandKit,
  onLogoChange,
  onColorsChange,
  onGenerate,
  isLoading,
}) => {
  const [showScenarios, setShowScenarios] = useState<boolean>(false);

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg space-y-8 h-full">
      
      <div>
        <label htmlFor="prompt" className="block text-lg font-semibold text-gray-800 dark:text-white mb-2">
          1. Votre Idée Créative
        </label>
        <textarea
          id="prompt"
          rows={5}
          className="w-full p-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-orange-500 focus:ring-orange-500 rounded-lg transition"
          placeholder="Ex: Une famille heureuse recevant les clés de sa nouvelle maison..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <div className="mt-2 text-right">
            <button 
              onClick={() => setShowScenarios(!showScenarios)}
              className="text-sm font-medium text-orange-600 hover:text-orange-800 dark:text-orange-400 dark:hover:text-orange-300"
            >
              {showScenarios ? 'Cacher les scénarios' : 'Utiliser un scénario prédéfini'}
            </button>
        </div>
      </div>

      {showScenarios && (
        <div className="space-y-3">
          {SCENARIOS.map(scenario => (
            <div key={scenario.id} className="p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg space-y-2">
              <h4 className="font-semibold text-gray-700 dark:text-gray-300">{scenario.title}</h4>
              <div className="grid grid-cols-1 gap-2">
                {scenario.data.scenes.map(scene => (
                  <button
                    key={scene.id}
                    onClick={() => {
                      const scenePrompt = `${scene.description}. Style visuel : ${scene.visual_style}.`;
                      setPrompt(scenePrompt);
                    }}
                    className="text-left p-3 rounded-md bg-white dark:bg-gray-700 hover:bg-orange-50 dark:hover:bg-gray-600 transition shadow-sm"
                    title="Utiliser cette scène comme prompt"
                  >
                    <p className="font-semibold text-sm text-gray-800 dark:text-gray-200">Scène {scene.id}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{scene.description}</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <BrandKit brandInfo={brandKit} onLogoChange={onLogoChange} onColorsChange={onColorsChange} />
      
      <div>
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
          3. Formats de Visuels
        </h3>
        <FormatSelector
          formats={SOCIAL_FORMATS}
          selected={selectedFormats}
          onSelectionChange={setSelectedFormats}
        />
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading || !prompt || selectedFormats.length === 0}
        className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold py-4 px-6 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Génération en cours...
          </>
        ) : (
          <>
            <GenerateIcon className="w-6 h-6" />
            Générer les Visuels
          </>
        )}
      </button>
    </div>
  );
};