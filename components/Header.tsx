
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg w-full py-4 sm:py-6">
            <div className="container mx-auto text-center px-4">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">
                    Professional Pakistani Portraits
                </h1>
                <p className="mt-2 text-md sm:text-lg text-gray-300 max-w-2xl mx-auto">
                    Transform your photo into an elegant, professional portrait with a touch of cultural heritage.
                </p>
            </div>
        </header>
    );
};

export default Header;
