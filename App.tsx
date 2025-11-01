
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { OutfitCard } from './components/OutfitCard';
import { Loader } from './components/Loader';
import { generateOutfitImage } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import type { Outfit } from './types';

const SparkleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C11.45 2 11 2.45 11 3V5C11 5.55 11.45 6 12 6C12.55 6 13 5.55 13 5V3C13 2.45 12.55 2 12 2ZM18.36 4.22C17.97 3.83 17.34 3.83 16.95 4.22L15.54 5.64C15.15 6.03 15.15 6.66 15.54 7.05C15.73 7.24 15.99 7.34 16.24 7.34C16.5 7.34 16.76 7.24 16.95 7.05L18.36 5.64C18.75 5.25 18.75 4.61 18.36 4.22ZM21 11H19C18.45 11 18 11.45 18 12C18 12.55 18.45 13 19 13H21C21.55 13 22 12.55 22 12C22 11.45 21.55 11 21 11ZM16.95 16.95C16.76 16.76 16.5 16.66 16.24 16.66C15.99 16.66 15.73 16.76 15.54 16.95C15.15 17.34 15.15 17.97 15.54 18.36L16.95 19.78C17.15 19.97 17.4 20.07 17.65 20.07C17.9 20.07 18.15 19.97 18.36 19.78C18.75 19.39 18.75 18.76 18.36 18.36L16.95 16.95ZM12 18C11.45 18 11 18.45 11 19V21C11 21.55 11.45 22 12 22C12.55 22 13 21.55 13 21V19C13 18.45 12.55 18 12 18ZM5.64 5.64C6.03 5.25 6.66 5.25 7.05 5.64C7.44 6.03 7.44 6.66 7.05 7.05L5.64 8.46C5.25 8.85 4.61 8.85 4.22 8.46C3.83 8.07 3.83 7.44 4.22 7.05L5.64 5.64ZM7.05 16.95L5.64 18.36C5.25 18.75 4.61 18.75 4.22 18.36C3.83 17.97 3.83 17.34 4.22 16.95L5.64 15.54C6.03 15.15 6.66 15.15 7.05 15.54C7.44 15.93 7.44 16.56 7.05 16.95ZM3 11H5C5.55 11 6 11.45 6 12C6 12.55 5.55 13 5 13H3C2.45 13 2 12.55 2 12C2 11.45 2.45 11 3 11Z" />
    </svg>
);

const App: React.FC = () => {
    const [originalImage, setOriginalImage] = useState<{ file: File, preview: string } | null>(null);
    const [generatedOutfits, setGeneratedOutfits] = useState<Outfit[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageSelect = (file: File) => {
        setOriginalImage({ file, preview: URL.createObjectURL(file) });
        setGeneratedOutfits([]);
        setError(null);
    };

    useEffect(() => {
        const objectUrl = originalImage?.preview;

        return () => {
            if (objectUrl) {
                URL.revokeObjectURL(objectUrl);
            }
        };
    }, [originalImage]);

    const handleGenerateOutfits = useCallback(async () => {
        if (!originalImage) return;

        setIsLoading(true);
        setError(null);
        setGeneratedOutfits([]);

        try {
            const base64Data = await fileToBase64(originalImage.file);
            const mimeType = originalImage.file.type;
            const outfitCategories = [
                { title: 'Casual', prompt: "Create a complete, stylish, and cohesive casual day-outfit as a flat-lay visualization featuring this clothing item. The background should be a clean, neutral white." },
                { title: 'Business', prompt: "Create a complete, stylish, and cohesive business casual office-appropriate outfit as a flat-lay visualization featuring this clothing item. The background should be a clean, neutral white." },
                { title: 'Night Out', prompt: "Create a complete, stylish, and cohesive outfit for a night out or a special event, as a flat-lay visualization featuring this clothing item. The background should be a clean, neutral white." }
            ];

            const promises = outfitCategories.map(category =>
                generateOutfitImage(base64Data, mimeType, category.prompt).then(imageUrl => ({
                    title: category.title,
                    imageUrl,
                }))
            );

            const results = await Promise.all(promises);
            setGeneratedOutfits(results);
        } catch (err) {
            console.error(err);
            setError('Failed to generate outfits. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }, [originalImage]);


    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
            <Header />
            <main className="container mx-auto px-4 py-8 md:py-12">
                <div className="max-w-4xl mx-auto flex flex-col items-center">
                    <p className="text-center text-lg md:text-xl text-gray-600 mb-8">
                        Stuck on what to wear? Upload a photo of one item and let our AI stylist create three complete looks for you.
                    </p>

                    <div className="w-full bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-200 mb-8">
                        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center">
                            <ImageUploader onImageSelect={handleImageSelect} currentImagePreview={originalImage?.preview} />
                            <div className="flex-1 text-center md:text-left">
                                <h2 className="text-xl font-bold text-gray-800 mb-2">1. Upload Your Item</h2>
                                <p className="text-gray-500 mb-4">Choose a clear photo of a single clothing item for the best results.</p>
                                <button
                                    onClick={handleGenerateOutfits}
                                    disabled={!originalImage || isLoading}
                                    className="w-full md:w-auto inline-flex items-center justify-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300"
                                >
                                    <SparkleIcon className="w-5 h-5 mr-2" />
                                    {isLoading ? 'Styling...' : 'Generate Outfits'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {isLoading && <Loader />}

                    {error && (
                        <div className="w-full max-w-2xl text-center bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
                            <strong className="font-bold">Oops!</strong>
                            <span className="block sm:inline ml-2">{error}</span>
                        </div>
                    )}

                    {!isLoading && generatedOutfits.length > 0 && (
                        <div className="w-full mt-8">
                             <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Your Styled Outfits</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {generatedOutfits.map((outfit) => (
                                    <OutfitCard key={outfit.title} title={outfit.title} imageUrl={outfit.imageUrl} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default App;
