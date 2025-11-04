
import React, { useState, useCallback, useEffect } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { PreviewArea } from './components/PreviewArea';
import { GeneratedImage, SocialFormat, BrandInfo } from './types';
import { generateSocialVisuals } from './services/cloudflareService';
import { BRAND_KIT, SOCIAL_FORMATS } from './constants';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'jeswitch_brand_kit';

const loadBrandKitFromStorage = (): BrandInfo | null => {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading brand kit from storage:', error);
  }
  return null;
};

const saveBrandKitToStorage = (brandKit: BrandInfo) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(brandKit));
  } catch (error) {
    console.error('Error saving brand kit to storage:', error);
  }
};

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [brandKit, setBrandKit] = useState<BrandInfo>(() => {
    const stored = loadBrandKitFromStorage();
    return stored || BRAND_KIT;
  });

  useEffect(() => {
    saveBrandKitToStorage(brandKit);
  }, [brandKit]);

  const handleLogoChange = (logo: string | null) => {
    setBrandKit(prev => {
      const updated = { ...prev, logo };
      saveBrandKitToStorage(updated);
      return updated;
    });
  };

  const handleColorsChange = (colors: BrandInfo['colors']) => {
    setBrandKit(prev => {
      const updated = { ...prev, colors };
      saveBrandKitToStorage(updated);
      return updated;
    });
  };

  const handleGenerate = useCallback(async () => {
    if (!prompt || selectedFormats.length === 0) {
      setError('Veuillez entrer un prompt et sélectionner au moins un format.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    const formatsToGenerate = SOCIAL_FORMATS.filter(f => selectedFormats.includes(f.id));

    try {
      const images = await generateSocialVisuals(prompt, formatsToGenerate, brandKit);
      setGeneratedImages(images);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Une erreur inconnue est survenue lors de la génération des images.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, selectedFormats, brandKit]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/5 xl:w-2/5">
            <ControlPanel
              prompt={prompt}
              setPrompt={setPrompt}
              selectedFormats={selectedFormats}
              setSelectedFormats={setSelectedFormats}
              brandKit={brandKit}
              onLogoChange={handleLogoChange}
              onColorsChange={handleColorsChange}
              onGenerate={handleGenerate}
              isLoading={isLoading}
            />
          </div>
          <div className="lg:w-3/5 xl:w-3/5">
            <PreviewArea
              isLoading={isLoading}
              images={generatedImages}
              error={error}
              selectedFormats={SOCIAL_FORMATS.filter(f => selectedFormats.includes(f.id))}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
