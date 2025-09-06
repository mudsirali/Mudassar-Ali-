
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ImageUploader from './components/ImageUploader';
import Loader from './components/Loader';
import PortraitGallery from './components/PortraitGallery';
import { generatePortraits } from './services/geminiService';
import type { GeneratedImage } from './types';

const App: React.FC = () => {
    const [originalImageFile, setOriginalImageFile] = useState<File | null>(null);
    const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageUpload = (file: File) => {
        setOriginalImageFile(file);
        setGeneratedImages([]);
        setError(null);
    };

    const handleReset = useCallback(() => {
        setOriginalImageFile(null);
        setGeneratedImages([]);
        setError(null);
        setIsLoading(false);
    }, []);

    const processImage = useCallback(async (file: File) => {
        setIsLoading(true);
        try {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = async () => {
                try {
                    const base64String = (reader.result as string).split(',')[1];
                    const mimeType = file.type;
                    const results = await generatePortraits(base64String, mimeType);
                    setGeneratedImages(results);
                } catch (e: unknown) {
                    console.error("Error generating portraits:", e);
                    setError(e instanceof Error ? e.message : "An unknown error occurred during image generation.");
                } finally {
                    setIsLoading(false);
                }
            };
            reader.onerror = (error) => {
                console.error("Error reading file:", error);
                setError("Failed to read the uploaded image file.");
                setIsLoading(false);
            };
        } catch (e: unknown) {
            console.error("Error processing image:", e);
            setError(e instanceof Error ? e.message : "An unknown error occurred.");
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        if (originalImageFile) {
            processImage(originalImageFile);
        }
    }, [originalImageFile, processImage]);

    return (
        <div className="min-h-screen flex flex-col bg-gray-900 text-white">
            <Header />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center justify-center">
                {!originalImageFile && !isLoading && <ImageUploader onImageUpload={handleImageUpload} />}
                {isLoading && <Loader />}
                {error && (
                    <div className="text-center p-8 bg-red-900/50 rounded-lg shadow-xl">
                        <h2 className="text-2xl font-bold text-red-400 mb-4">An Error Occurred</h2>
                        <p className="text-red-300">{error}</p>
                        <button
                            onClick={handleReset}
                            className="mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300"
                        >
                            Try Again
                        </button>
                    </div>
                )}
                {!isLoading && generatedImages.length > 0 && (
                    <PortraitGallery images={generatedImages} onReset={handleReset} />
                )}
            </main>
            <Footer />
        </div>
    );
};

export default App;
