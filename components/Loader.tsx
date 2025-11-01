
import React from 'react';

export const Loader: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center p-8 space-y-4">
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-600"></div>
            <p className="text-lg font-semibold text-gray-700">Generating your outfits...</p>
             <p className="text-sm text-gray-500">This can take a moment, the AI is being creative!</p>
        </div>
    );
};
