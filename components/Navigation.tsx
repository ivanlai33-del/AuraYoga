
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, User, Globe, ChevronDown } from 'lucide-react';
import { useCart } from '../CartContext';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const EnsoLogo: React.FC = () => (
  <div className="relative w-8 h-8 mr-2 group">
    <svg viewBox="0 0 100 100" className="w-full h-full animate-enso-breathe">
      <circle 
        cx="50" cy="50" r="40" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeDasharray="220 30"
        strokeLinecap="round"
        className="text-accent-gold transition-all duration-[2000ms] group-hover:rotate-180"
      />
      <circle 
        cx="50" cy="50" r="32" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1" 
        strokeDasharray="10 20"
        className="text-primary-900/20"
      />
    </svg>
    <div className="absolute inset-0 bg-accent-gold/5 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
  </div>
);

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLang, setShowLang] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();
  const { user } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const isActive = (path: string) => location.pathname === path;

  const languages = [
    { code: 'zh', label: '繁中' },
    { code: 'en', label: 'EN' },
    { code: 'ja', label: '日本語' },
    { code: 'ko', label: '한국어' }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-[100] bg-white/90 backdrop-blur-3xl border-b border-accent-gold/10"
    >
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo - Elegant Cinzel with Enso */}
          <Link to="/" className="flex-shrink-0 flex items-center group">
            <EnsoLogo />
            <span className="font-cinzel text-[1.5rem] tracking-[0.25em] text-primary-900 font-bold uppercase transition-all duration-700 group-hover:tracking-[0.4em]">
              {user?.name || 'AURAYOGA'}
              <span className="text-accent-gold">.</span>
            </span>
          </Link>

          {/* Desktop Menu - Editorial Spacing */}
          <div className="hidden md:flex space-x-12 items-center">
            {[
                { name: t('nav.about'), path: '/microsite/about' },
                { name: t('nav.classes'), path: '/microsite/classes' },
                { name: t('nav.shop'), path: '/microsite/shop' },
                { name: t('nav.contact'), path: '/microsite/contact' }
            ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative group py-2 overflow-hidden"
                >
                  <span className={`text-[12px] font-bold tracking-[0.4em] uppercase transition-all duration-700 ${isActive(item.path) ? 'text-primary-900' : 'text-primary-900/30 group-hover:text-primary-900'}`}>
                    {item.name}
                  </span>
                  <motion.div 
                    initial={false}
                    animate={{ width: isActive(item.path) ? '100%' : '0%' }}
                    className="absolute bottom-0 left-0 h-[1px] bg-accent-gold transition-all duration-700 group-hover:w-full"
                  />
                </Link>
            ))}

            <div className="h-8 w-px bg-accent-gold/10 mx-4"></div>

            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setShowLang(!showLang)}
                className="flex items-center gap-2 text-[12px] font-bold tracking-[0.2em] text-primary-900/40 hover:text-primary-900 transition-colors uppercase"
              >
                <Globe size={15} strokeWidth={1.5} />
                {languages.find(l => l.code === language)?.label}
                <ChevronDown size={12} className={`transition-transform duration-500 ${showLang ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {showLang && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-4 bg-white/80 backdrop-blur-3xl border-silk rounded-2xl p-4 shadow-2xl min-w-[140px] z-[110]"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code as any);
                          setShowLang(false);
                        }}
                        className={`w-full text-left px-4 py-3 text-[11px] font-bold tracking-widest uppercase transition-colors rounded-xl ${language === lang.code ? 'bg-primary-900 text-white' : 'text-primary-900/40 hover:bg-primary-900/5 hover:text-primary-900'}`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Icons Hub */}
            <div className="flex items-center gap-10">
                {/* Cart Icon */}
                <Link to="/microsite/cart" className="text-primary-900/40 hover:text-primary-900 relative transition-all duration-700 hover:-translate-y-1">
                  <ShoppingBag size={20} strokeWidth={1.5} />
                  {cartCount > 0 && (
                    <span className="absolute -top-3 -right-3 bg-accent-gold text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-2xl animate-pulse">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {/* Auth & Profile */}
                {user ? (
                  <Link to="/profile" className="text-primary-900/40 hover:text-primary-900 transition-all duration-700 hover:-translate-y-1">
                    <User size={20} strokeWidth={1.5} />
                  </Link>
                ) : (
                  <Link to="/login" className="text-[12px] font-bold tracking-[0.4em] uppercase text-primary-900/40 hover:text-primary-900 transition-colors">
                    {t('nav.login')}
                  </Link>
                )}

                <Link to="/microsite/classes" className="bg-primary-900 text-white px-10 py-3.5 rounded-full text-[12px] font-bold tracking-[0.3em] shadow-2xl shadow-primary-900/20 hover:bg-accent-gold transition-all duration-1000 uppercase">
                  {t('nav.booking')}
                </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-6">
            <Link to="/microsite/cart" className="text-primary-900 relative">
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent-gold text-white text-[8px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-primary-900 hover:text-accent-gold transition-colors"
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-accent-gold/10 overflow-hidden"
          >
            <div className="px-8 py-12 space-y-8">
              {[
                { name: t('nav.about'), path: '/microsite/about' },
                { name: t('nav.classes'), path: '/microsite/classes' },
                { name: t('nav.shop'), path: '/microsite/shop' },
                { name: t('nav.contact'), path: '/microsite/contact' }
              ].map((item, idx) => (
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  key={item.path}
                >
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`block text-xl font-cinzel font-bold tracking-widest ${isActive(item.path) ? 'text-accent-gold' : 'text-primary-900'}`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              
              <div className="pt-8 border-t border-accent-gold/10 flex flex-wrap gap-4">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code as any);
                      setIsOpen(false);
                    }}
                    className={`px-4 py-2 text-[11px] font-bold tracking-widest rounded-full border ${language === lang.code ? 'bg-primary-900 text-white border-primary-900' : 'text-primary-900/40 border-primary-900/10'}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>

              <Link
                to="/microsite/classes"
                onClick={() => setIsOpen(false)}
                className="block w-full bg-primary-900 text-white text-center py-5 rounded-2xl font-bold tracking-[0.4em] uppercase shadow-xl"
              >
                {t('nav.booking')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;
