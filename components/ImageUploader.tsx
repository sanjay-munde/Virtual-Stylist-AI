
import React, { useCallback, useRef } from 'react';

const UploadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
);

interface ImageUploaderProps {
    onImageSelect: (file: File) => void;
    currentImagePreview?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, currentImagePreview }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onImageSelect(file);
        }
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        const file = event.dataTransfer.files?.[0];
        if (file) {
            onImageSelect(file);
        }
    }, [onImageSelect]);
    
    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
    };

    return (
        <div 
            className="w-full md:w-64 h-64 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-center p-4 cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-300 relative"
            onClick={handleClick}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
        >
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/png, image/jpeg, image/webp"
            />
            {currentImagePreview ? (
                <img src={currentImagePreview} alt="Preview" className="w-full h-full object-contain rounded-md" />
            ) : (
                <div className="flex flex-col items-center text-gray-500">
                    <UploadIcon className="w-12 h-12 mb-2" />
                    <span className="font-semibold">Click or drag file</span>
                    <span className="text-sm">to upload</span>
                </div>
            )}
        </div>
    );
};
