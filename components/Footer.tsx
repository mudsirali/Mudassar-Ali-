
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="w-full py-4 mt-12 bg-gray-900 border-t border-gray-700">
            <div className="container mx-auto text-center text-gray-500">
                <p>&copy; {new Date().getFullYear()} Professional Pakistani Portraits. Powered by AI.</p>
            </div>
        </footer>
    );
};

export default Footer;
