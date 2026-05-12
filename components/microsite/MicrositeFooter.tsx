import React from 'react';
import { Instagram, Facebook, Globe } from 'lucide-react';
import { TeacherMicrositeData, ThemeStyles } from '../../types/microsite';

interface MicrositeFooterProps {
    teacher: TeacherMicrositeData;
    theme: ThemeStyles;
}

const MicrositeFooter: React.FC<MicrositeFooterProps> = ({ teacher, theme }) => {
    return (
        <footer className={`py-12 px-6 ${theme.primary} text-white relative z-10`}>
            <div className="max-w-xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-end gap-6 text-center md:text-left">
                <div>
                    <div className="font-cursive text-5xl mb-4 text-white">{teacher.name}<span className="text-white/50">.</span></div>
                    <p className="text-sm opacity-60 max-w-xs font-sans mb-2">{teacher.bio.substring(0, 30)}...</p>
                    <div className="text-xs opacity-40">© 2026 {teacher.name}. All rights reserved.</div>
                </div>
                <div className="flex flex-col items-center md:items-end gap-2">
                    <div className="text-sm font-bold opacity-80 mb-1">聯繫 {teacher.name}</div>
                    <div className="flex gap-4">
                        {teacher.social.instagram && (
                            <a href={teacher.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white/80 cursor-pointer" aria-label="Instagram">
                                <Instagram size={20} />
                            </a>
                        )}
                        {teacher.social.facebook && (
                            <a href={teacher.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white/80 cursor-pointer" aria-label="Facebook">
                                <Facebook size={20} />
                            </a>
                        )}
                        {teacher.social.website && (
                            <a href={teacher.social.website} target="_blank" rel="noopener noreferrer" className="hover:text-white/80 cursor-pointer" aria-label="Website">
                                <Globe size={20} />
                            </a>
                        )}
                    </div>
                    <div className="text-xs opacity-30 mt-2 font-sans">Powered by <span className="font-bold">AuraFlow</span></div>
                </div>
            </div>
            {/* Spacer for sticky bar */}
            <div className="h-24 md:h-0"></div>
        </footer>
    );
};

export default MicrositeFooter;
