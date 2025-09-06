
import React from 'react';
import type { GeneratedImage } from '../types';

interface PortraitGalleryProps {
    images: GeneratedImage[];
    onReset: () => void;
}

const PortraitGallery: React.FC<PortraitGalleryProps> = ({ images, onReset }) => {
    return (
        <div className="w-full max-w-7xl animate-fade-in">
            <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Your Professional Portraits are Ready!</h2>
                <p className="mt-2 text-lg text-gray-300">Download your new look or start over with a different photo.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {images.map((image, index) => (
                    <div key={index} className="group relative overflow-hidden rounded-xl bg-gray-800 shadow-lg transform transition-transform duration-300 hover:scale-105">
                        <img src={image.src} alt={image.alt} className="w-full h-auto aspect-[3/4] object-cover" />
                        <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <h3 className="text-xl font-bold text-white text-center mb-4">{image.alt.replace('Professional portrait at ', '')}</h3>
                            <a
                                href={image.src}
                                download={`professional-portrait-${image.alt.replace(/\s+/g, '-')}.png`}
                                className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300 flex items-center"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                                Download
                            </a>
                        </div>
                    </div>
                ))}
            </div>
            <div className="text-center mt-12">
                <button
                    onClick={onReset}
                    className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 text-lg"
                >
                    Start Over with a New Photo
                </button>
            </div>
        </div>
    );
};

export default PortraitGallery;
