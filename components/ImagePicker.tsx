import React, { useState } from 'react';
import { Image as ImageIcon, Camera, X } from 'lucide-react';
import MediaLibrary from './MediaLibrary';

interface ImagePickerProps {
    label?: string;
    value: string;
    onChange: (url: string) => void;
    placeholder?: string;
    aspectRatio?: 'square' | 'video' | 'portrait' | 'auto'; // 'auto' uses object-cover with h-full
}

const ImagePicker: React.FC<ImagePickerProps> = ({
    label,
    value,
    onChange,
    placeholder = '請選擇圖片...',
    aspectRatio = 'auto'
}) => {
    const [showModal, setShowModal] = useState(false);

    const handleSelect = (url: string) => {
        onChange(url);
        setShowModal(false);
    };

    return (
        <div className="w-full">
            {label && <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">{label}</label>}

            <div className="flex gap-4 items-start">
                <div className={`
                    relative group bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden shrink-0 
                    ${aspectRatio === 'square' ? 'w-24 h-24' : ''}
                    ${aspectRatio === 'portrait' ? 'w-24 h-32' : ''}
                    ${aspectRatio === 'video' ? 'w-32 h-20' : ''}
                    ${aspectRatio === 'auto' ? 'w-24 h-24' : ''} 
                `}>
                    {value ? (
                        <img
                            src={value}
                            alt="Selected"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                            <ImageIcon size={20} />
                        </div>
                    )}

                    {/* Quick remove button if value exists */}
                    {value && (
                        <button
                            onClick={(e) => { e.stopPropagation(); onChange(''); }}
                            className="absolute top-1 right-1 p-1 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
                        >
                            <X size={12} />
                        </button>
                    )}
                </div>

                <div className="flex-1">
                    <div
                        onClick={() => setShowModal(true)}
                        className="bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between cursor-pointer hover:border-primary-300 hover:ring-2 hover:ring-primary-50 transition-all group"
                    >
                        <span className={`text-sm truncate ${value ? 'text-gray-800' : 'text-gray-400'}`}>
                            {value || placeholder}
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                            <Camera size={16} />
                        </div>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1.5 ml-1">
                        支援手機拍照或從相簿上傳
                    </p>
                </div>
            </div>

            {/* Fullscreen Modal for Picker */}
            {showModal && (
                <div className="fixed inset-0 z-[60] flex flex-col bg-gray-50/95 backdrop-blur-sm animate-fade-in">
                    <div className="p-4 bg-white border-b border-gray-100 flex justify-between items-center shadow-sm shrink-0">
                        <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                            <Camera className="text-primary-500" size={20} />
                            選擇照片
                        </h3>
                        <button
                            onClick={() => setShowModal(false)}
                            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 md:p-8">
                        <div className="max-w-4xl mx-auto">
                            <MediaLibrary onSelect={handleSelect} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImagePicker;
