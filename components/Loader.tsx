
import React, { useState, useEffect } from 'react';
import { PAKISTANI_LANDMARKS } from '../constants';

const loadingMessages = [
    "Warming up the AI artist...",
    "Selecting the perfect shalwar kameez...",
    "Adjusting the studio lights...",
    "Finding the best waistcoat...",
    ...PAKISTANI_LANDMARKS.map(lm => `Traveling to ${lm.name}, ${lm.location}...`),
    "Applying final professional touches...",
    "Almost ready to unveil your new look!"
];

const Loader: React.FC = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center text-center p-8">
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-emerald-400"></div>
            <h2 className="text-2xl font-semibold mt-6 text-gray-200">Generating Your Portraits...</h2>
            <p className="text-lg text-gray-400 mt-2 transition-opacity duration-500">
                {loadingMessages[messageIndex]}
            </p>
        </div>
    );
};

export default Loader;
