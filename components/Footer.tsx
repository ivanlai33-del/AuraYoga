
import React from 'react';
import { Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';
import { useAuth } from '../contexts/AuthContext';

const Footer: React.FC = () => {
  const { user } = useAuth();
  const brandName = user?.name || 'AURAYOGA';
  const social = user?.social || SOCIAL_LINKS;

  return (
    <footer className="bg-primary-900 text-white/40 py-16 border-t border-accent-gold/10 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent-gold/5 rounded-full blur-3xl -z-0 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          {/* Left Side: Logo & Philosophy */}
          <div className="flex flex-col items-center md:items-start gap-6">
            <div className="flex items-center">
              <span className="font-cinzel text-3xl font-bold text-white tracking-[0.2em] uppercase">{brandName}<span className="text-accent-gold">.</span></span>
            </div>
            <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/20 italic text-center md:text-left">
              Elevating the frequency of your existence.
            </p>
          </div>

          {/* Social Hub */}
          <div className="flex gap-8">
            {[
                { icon: Instagram, url: social.instagram, label: 'IG' },
                { icon: Facebook, url: social.facebook, label: 'FB' },
                { icon: Youtube, url: social.youtube || SOCIAL_LINKS.youtube, label: 'YT' },
                { icon: MessageCircle, url: social.website || SOCIAL_LINKS.line, label: 'LINE' }
            ].map((item, idx) => (
                <a 
                    key={idx} 
                    href={item.url || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center text-white/20 hover:text-accent-gold hover:border-accent-gold transition-all duration-700 hover:-translate-y-2 group"
                    title={item.label}
                >
                    <item.icon size={18} strokeWidth={1.5} />
                </a>
            ))}
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] font-bold tracking-[0.5em] uppercase text-white/10">
            &copy; {new Date().getFullYear()} {brandName} SILK SANCTUARY • ALL RIGHTS RESERVED
          </p>
          <div className="flex items-center gap-8 text-[9px] font-bold tracking-[0.3em] uppercase">
            <span className="text-white/20 hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="text-white/20 hover:text-white cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
