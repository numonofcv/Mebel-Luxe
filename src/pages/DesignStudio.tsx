import React, { useState } from 'react';
import { useTranslation } from '../contexts/LanguageContext';

import DesignStudioHero from '../components/design-studio/DesignStudioHero';
import DesignStudioForm from '../components/design-studio/DesignStudioForm';
import DesignStudioSuggestions from '../components/design-studio/DesignStudioSuggestions';
import DesignStudioCanvas from '../components/design-studio/DesignStudioCanvas';

import { useDesignStudio } from '../hooks/useDesignStudio';

const DesignStudio: React.FC = () => {
  const { lang, t } = useTranslation();
  const [prompt, setPrompt] = useState('');
  const {
    isGenerating,
    generatedImage,
    error,
    setError,
    generateImage
  } = useDesignStudio();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    await generateImage(prompt);
  };

  const suggestions = [
    { uz: "Modern mehmonxona, zumrad yashil divan va eman yog'ochli pol", en: "Modern living room, emerald green sofa and oak wood floor" },
    { uz: "Minimalistik yotoqxona, katta derazalar va loft uslubi", en: "Minimalistic bedroom, large windows and loft style" },
    { uz: "Klassik oshxona, marmar stol va oltin rangdagi detallar", en: "Classic kitchen, marble table and gold accents" }
  ];

  return (
    <div className="min-h-screen pb-32 animate-in fade-in duration-700">
      <div className="container mx-auto px-4 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-12">
            <DesignStudioHero />
            <DesignStudioForm
              prompt={prompt}
              setPrompt={setPrompt}
              isGenerating={isGenerating}
              handleGenerate={handleGenerate}
            />
            <DesignStudioSuggestions
              suggestions={suggestions}
              setPrompt={setPrompt}
            />
          </div>
          <div className="lg:col-span-7">
            <DesignStudioCanvas
              generatedImage={generatedImage}
              isGenerating={isGenerating}
              error={error}
              setError={setError}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignStudio;
