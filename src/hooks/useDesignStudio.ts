import { useState } from 'react';

export const useDesignStudio = () => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const generateImage = async (prompt: string) => {
        if (!prompt.trim() || isGenerating) return;

        setIsGenerating(true);
        setError(null);
        setGeneratedImage(null);

        try {
            await new Promise(resolve => setTimeout(resolve, 2000));

            setGeneratedImage('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200');
        } catch (err) {
            console.error(err);
            setError("Hozirda dizayn yaratish imkoniyati yo'q. Iltimos, birozdan so'ng qayta urining.");
        } finally {
            setIsGenerating(false);
        }
    };

    return {
        isGenerating,
        generatedImage,
        error,
        setError,
        generateImage
    };
};
