
import React from 'react';

interface OutfitCardProps {
    title: string;
    imageUrl: string;
}

export const OutfitCard: React.FC<OutfitCardProps> = ({ title, imageUrl }) => {
    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 transform hover:-translate-y-2 transition-transform duration-300">
            <div className="aspect-w-1 aspect-h-1 w-full bg-gray-100">
                 <img src={imageUrl} alt={`Outfit for ${title}`} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 text-center">
                <h3 className="text-lg font-bold text-gray-900">{title}</h3>
            </div>
        </div>
    );
};
