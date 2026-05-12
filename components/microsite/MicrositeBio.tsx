import React from 'react';
import { Instagram, Facebook, Globe } from 'lucide-react';
import { TeacherStats, ThemeStyles } from '../../types/microsite';

interface MicrositeBioProps {
    teacherName: string;
    bio: string;
    stats: TeacherStats;
    tags: string[];
    social: {
        instagram?: string;
        facebook?: string;
        website?: string;
    };
    theme: ThemeStyles;
}

const MicrositeBio: React.FC<MicrositeBioProps> = ({ teacherName, bio, stats, tags, social, theme }) => {
    return (
        <section>
            <h2 className="font-bold text-2xl mb-6">關於 {teacherName}</h2>
            <div className="flex gap-4 mb-6 text-sm">
                {/* Stats Section */}
                <div className="text-center">
                    <div className={`font-bold text-xl ${theme.accent}`}>{stats.students}+</div>
                    <div className="text-gray-400 text-xs">學員人數</div>
                </div>
                <div className="w-px bg-gray-200"></div>
                <div className="text-center">
                    <div className={`font-bold text-xl ${theme.accent}`}>{stats.rating}</div>
                    <div className="text-gray-400 text-xs">學員好評</div>
                </div>
                <div className="w-px bg-gray-200"></div>
                <div className="text-center">
                    {/* Social Links */}
                    <div className="flex gap-2 justify-center h-full items-center">
                        {social.instagram && (
                            <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-600 transition-colors cursor-pointer" aria-label="Instagram">
                                <Instagram size={18} />
                            </a>
                        )}
                        {social.facebook && (
                            <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 transition-colors cursor-pointer" aria-label="Facebook">
                                <Facebook size={18} />
                            </a>
                        )}
                        {social.website && (
                            <a href={social.website} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-600 transition-colors cursor-pointer" aria-label="Website">
                                <Globe size={18} />
                            </a>
                        )}
                    </div>
                </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
                {bio}
            </p>
            {/* SEO Tags */}
            <div className="flex flex-wrap gap-2">
                {tags.map(tag => (
                    <span key={tag} className={`px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-600`}>#{tag}</span>
                ))}
            </div>
        </section>
    );
};

export default MicrositeBio;
