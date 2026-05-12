
import React, { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ChevronRight, Calendar, Share2, Edit2, Save, X, ImageIcon, Sparkles, Globe } from 'lucide-react';
import { CONTACT_INFO, AURA_PROFILE } from '../../constants';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import ImagePicker from '../../components/ImagePicker';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';

const Home: React.FC = () => {
    const { t, language } = useLanguage();
    const { schedule, classTypes, siteContent, updateSiteContent } = useData();
    const { isAdmin } = useAuth();
    
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editForm, setEditForm] = useState(siteContent.home);

    // Randomize Hero Images (1-10)
    const [heroImages, setHeroImages] = useState<string[]>([]);
    const [randomCopy, setRandomCopy] = useState({ headline: '', subline: '' });

    useEffect(() => {
        // Pick 5 random unique numbers from 1 to 10
        const allNums = Array.from({ length: 10 }, (_, i) => i + 1);
        const shuffled = allNums.sort(() => 0.5 - Math.random());
        // Use relative paths that are more likely to work with Vite's ./ base
        const selected = shuffled.slice(0, 5).map(num => `assets/images/hero-${num}.jpg`);
        setHeroImages(selected);

        // Pick 1 of 5 random copy variants based on language
        const copyVariant = Math.floor(Math.random() * 5);
        const translatedCopy = t('home.hero', copyVariant);
        setRandomCopy(translatedCopy);
    }, [language]);

    useEffect(() => {
        if (heroImages.length <= 1) return;
        const timer = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
        }, 25000);
        return () => clearInterval(timer);
    }, [heroImages]);

    const handleSave = () => {
        updateSiteContent({ home: editForm });
        setIsEditMode(false);
    };

    return (
        <div className="pb-32 relative bg-[#FDFCFB]">
            {/* Admin Toggle */}
            {isAdmin && (
                <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="fixed bottom-24 right-12 z-50 flex flex-col gap-4"
                >
                    <button
                        onClick={() => {
                            if (isEditMode) handleSave();
                            else setIsEditMode(true);
                        }}
                        className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all ${isEditMode ? 'bg-accent-gold text-white' : 'bg-primary-900 text-white hover:scale-110'}`}
                    >
                        {isEditMode ? <Save size={24} /> : <Edit2 size={24} />}
                    </button>
                    {isEditMode && (
                        <button
                            onClick={() => {
                                setIsEditMode(false);
                                setEditForm(siteContent.home);
                            }}
                            className="w-16 h-16 rounded-full bg-white text-primary-900/40 shadow-xl flex items-center justify-center hover:text-red-500 transition-colors"
                        >
                            <X size={24} />
                        </button>
                    )}
                </motion.div>
            )}

            {/* Hero Carousel Section - Full Visibility Focus */}
            <section className="relative h-screen min-h-[700px] w-full overflow-hidden rounded-b-[10rem] shadow-2xl border-b border-accent-gold/10 bg-primary-900">
                {/* Background Images */}
                <div className="absolute inset-0 z-0">
                    <AnimatePresence mode="wait">
                        {heroImages.length > 0 && heroImages.map((img, idx) => (
                            idx === currentImageIndex && (
                                <motion.div
                                    key={img}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 0.5 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 2 }}
                                    className="absolute inset-0"
                                >
                                    <img
                                        src={img}
                                        alt="Yoga Background"
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            if (!target.src.includes('hero-1.jpg')) {
                                                target.src = 'assets/images/hero-1.jpg';
                                            }
                                        }}
                                    />
                                    {/* Dark Overlay to ensure text readability */}
                                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
                                </motion.div>
                            )
                        ))}
                    </AnimatePresence>
                </div>
                
                {/* Hero Content Overlay */}
                <div className="absolute inset-0 flex items-center justify-center px-12 z-20">
                    <motion.div 
                        key={randomCopy.headline}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="text-center space-y-12 max-w-5xl"
                    >
                        <div className="inline-flex items-center gap-4 px-6 py-2 bg-white/10 backdrop-blur-xl text-white border border-white/20 rounded-full text-[10px] font-bold tracking-[0.6em] uppercase">
                            <Sparkles size={14} className="text-accent-gold animate-pulse" /> 
                            AURAYOGA SANCTUARY
                        </div>
                        
                        <h2 className="text-7xl md:text-9xl font-cinzel font-bold text-white uppercase tracking-tighter leading-[0.9] drop-shadow-2xl">
                            {randomCopy.headline.split(' ').map((word, i) => (
                                <span key={i} className={i % 2 === 1 ? 'text-accent-gold italic font-light' : ''}>
                                    {word}{' '}
                                </span>
                            ))}
                        </h2>
                        
                        <p className="text-2xl md:text-3xl font-light text-white/80 italic max-w-3xl mx-auto leading-relaxed drop-shadow-xl">
                            {randomCopy.subline}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-8 justify-center pt-12">
                            <Link to="/microsite/classes" className="bg-white text-primary-900 px-16 py-6 rounded-2xl font-bold text-[11px] tracking-[0.5em] shadow-2xl hover:bg-accent-gold hover:text-white transition-all duration-1000 uppercase flex items-center gap-6 group">
                                {t('nav.booking')} <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Slide Indicators */}
                <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-4 z-30">
                    {heroImages.map((_, idx) => (
                        <button 
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`h-[3px] transition-all duration-1000 ${idx === currentImageIndex ? 'w-20 bg-accent-gold' : 'w-8 bg-white/30 hover:bg-white/60'}`}
                        />
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section className="py-48 px-12 relative overflow-hidden bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-32 space-y-8">
                        <div className="text-accent-gold font-bold text-[11px] tracking-[0.6em] uppercase">{t('home.features.title')}</div>
                        <h3 className="text-5xl md:text-7xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter">
                            A Practice of <span className="text-accent-gold italic font-light">Presence</span>
                        </h3>
                        <p className="text-2xl font-light text-primary-900/40 italic max-w-2xl mx-auto">{t('home.features.subtitle')}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-16">
                        <motion.div 
                            whileHover={{ y: -10 }}
                            className="bg-white p-16 rounded-[4rem] border border-gray-100 shadow-xl flex flex-col gap-10 group"
                        >
                            <div className="w-20 h-20 bg-primary-900 text-accent-gold rounded-[2rem] flex items-center justify-center group-hover:rotate-12 transition-transform duration-1000 relative overflow-hidden">
                                <img src="assets/images/class-hatha.jpg" alt="Schedule" className="absolute inset-0 w-full h-full object-cover opacity-20" />
                                <Calendar size={32} strokeWidth={1} className="relative z-10" />
                            </div>
                            <h4 className="text-3xl font-cinzel font-bold text-primary-900 uppercase tracking-widest">Ritual Schedule</h4>
                            <p className="text-lg font-light text-primary-900/50 leading-relaxed italic">Seamlessly align your energy with our curated seasonal practice cycles.</p>
                        </motion.div>

                        <motion.div 
                            whileHover={{ y: -10 }}
                            className="bg-white p-16 rounded-[4rem] border border-gray-100 shadow-xl flex flex-col gap-10 group"
                        >
                            <div className="w-20 h-20 bg-primary-900 text-accent-gold rounded-[2rem] flex items-center justify-center group-hover:rotate-12 transition-transform duration-1000 relative overflow-hidden">
                                <img src="assets/images/class-yin.jpg" alt="Boutique" className="absolute inset-0 w-full h-full object-cover opacity-20" />
                                <ImageIcon size={32} strokeWidth={1} className="relative z-10" />
                            </div>
                            <h4 className="text-3xl font-cinzel font-bold text-primary-900 uppercase tracking-widest">Boutique Curations</h4>
                            <p className="text-lg font-light text-primary-900/50 leading-relaxed italic">Hand-picked essentials designed to elevate your sensory practice experience.</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
