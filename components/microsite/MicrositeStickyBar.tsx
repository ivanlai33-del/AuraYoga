import React from 'react';
import { ThemeStyles } from '../../types/microsite';

interface MicrositeStickyBarProps {
    price?: number;
    originalPrice?: number;
    theme: ThemeStyles;
    onBook: () => void;
}

const MicrositeStickyBar: React.FC<MicrositeStickyBarProps> = ({
    price = 450,
    originalPrice = 800,
    theme,
    onBook
}) => {
    return (
        <div className={`fixed bottom-0 left-0 right-0 p-4 ${theme.card} border-t border-gray-100/50 backdrop-blur-lg z-20`}>
            <div className="max-w-xl mx-auto flex items-center justify-between gap-4">
                <div className="flex flex-col">
                    <span className="text-xs text-gray-400 font-bold">體驗課程</span>
                    <span className={`text-xl font-bold ${theme.accent}`}>
                        ${price} <span className="text-xs text-gray-300 font-normal line-through">${originalPrice}</span>
                    </span>
                </div>
                <button
                    onClick={onBook}
                    className={`${theme.primary} text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:brightness-110 active:scale-95 transition-all flex-1`}
                >
                    立即預約
                </button>
            </div>
        </div>
    );
};

export default MicrositeStickyBar;
