import React from 'react';
import { MapPin } from 'lucide-react';
import { ThemeStyles } from '../../types/microsite';

interface MicrositeHeroProps {
    name: string;
    title: string;
    location: string;
    image: string;
    theme: ThemeStyles;
    isEditable?: boolean;
    onNameChange?: (e: React.FormEvent<HTMLHeadingElement>) => void;
}

const MicrositeHero: React.FC<MicrositeHeroProps> = ({
    name,
    title,
    location,
    image,
    theme,
    isEditable = false,
    onNameChange
}) => {
    return (
        <header className="relative h-screen max-h-[600px] overflow-hidden">
            <img
                src={image}
                alt="Teacher Cover"
                className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white pb-16`}>
                <div className="max-w-xl mx-auto w-full">
                    <div className="flex gap-2 text-xs font-bold uppercase tracking-wider mb-2 opacity-80">
                        <span className="bg-white/20 px-2 py-0.5 rounded backdrop-blur-sm shadow-sm">
                            aurayoga.com/teacher/{name.toLowerCase().replace(/\s+/g, '_')}
                        </span>
                        <span className="bg-white/20 px-2 py-0.5 rounded backdrop-blur-sm flex items-center gap-1">
                            <MapPin size={10} /> {location}
                        </span>
                    </div>
                    <div className="flex items-center gap-3 group/edit">
                        <h1
                            className="text-6xl md:text-7xl mb-2 font-cursive leading-tight border-b-2 border-transparent hover:border-white/50 transition-colors cursor-text focus:outline-none"
                            contentEditable={isEditable}
                            suppressContentEditableWarning
                            onInput={onNameChange}
                        >
                            {name}
                        </h1>
                        {isEditable && (
                            <div className="opacity-0 group-hover/edit:opacity-100 transition-opacity bg-white/20 p-1.5 rounded-full backdrop-blur-sm cursor-pointer hover:bg-white/30">
                                <span className="text-[10px] font-sans font-bold px-1">編輯名稱</span>
                            </div>
                        )}
                    </div>
                    <p className="text-xl opacity-90 font-medium font-sans tracking-wide">{title}</p>
                </div>
            </div>
        </header>
    );
};

export default MicrositeHero;
