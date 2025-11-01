
import React from 'react';

const HangerIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18.37 12.37L20.41 11a2 2 0 0 0-2.83-2.83l-1.92 1.92m-5.12 5.12L2 22M15 9l-1.08 1.08a2 2 0 0 0 0 2.83L15 14m-4.08 1.08L10 16a2 2 0 0 1-2.83 0l-1.08-1.08a2 2 0 0 1 0-2.83L7 11m7.08-1.08l-1.54 1.54m-4.08 4.08L8 15"/>
        <path d="M12 12l6-6"/>
        <path d="M4 8l4-4"/>
        <path d="M16 4l4 4"/>
    </svg>
);


export const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-center">
                    <HangerIcon className="w-8 h-8 text-indigo-600 mr-3"/>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                        Virtual Stylist AI
                    </h1>
                </div>
            </div>
        </header>
    );
};
