
import React, { useMemo, useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useCart } from '../../CartContext';
import { Clock, Users, ArrowRight, Calendar, Sparkles, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';

const Classes: React.FC = () => {
    const { schedule, classTypes } = useData();
    const { addToCart } = useCart();
    const { t } = useLanguage();
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    const categories = ['all', ...Array.from(new Set(classTypes.map(c => c.category || 'Yoga')))];

    const filteredSchedule = useMemo(() => {
        let list = [...schedule].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        if (selectedCategory !== 'all') {
            list = list.filter(item => {
                const type = classTypes.find(t => t.id === item.classTypeId);
                return (type?.category || 'Yoga') === selectedCategory;
            });
        }
        return list;
    }, [schedule, selectedCategory, classTypes]);

    return (
        <div className="bg-[#FDFCFB] min-h-screen">
            {/* Cinematic Hero Section */}
            <section className="relative h-[50vh] w-full overflow-hidden rounded-b-[8rem] shadow-2xl">
                <img 
                    src="assets/images/hero-2.jpg" 
                    className="absolute inset-0 w-full h-full object-cover grayscale-[0.3] brightness-50" 
                    alt="Rituals"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-primary-900/60 via-transparent to-primary-900/40"></div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center space-y-6"
                    >
                        <div className="inline-flex items-center gap-4 px-6 py-2 bg-white/10 backdrop-blur-xl text-white border border-white/20 rounded-full text-[10px] font-bold tracking-[0.6em] uppercase">
                            <Sparkles size={14} className="text-accent-gold" /> {t('nav.classes')}
                        </div>
                        <h2 className="text-6xl md:text-8xl font-cinzel font-bold text-white uppercase tracking-widest">Ritual Schedule</h2>
                    </motion.div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-12 py-32">
                {/* Category Filters */}
                <div className="flex flex-wrap gap-6 mb-24 justify-center">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-10 py-4 rounded-2xl text-[10px] font-bold tracking-[0.4em] uppercase transition-all duration-700 ${selectedCategory === cat ? 'bg-primary-900 text-white shadow-2xl scale-110' : 'bg-white text-primary-900/40 hover:bg-primary-900/5'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Schedule Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                    <AnimatePresence mode="popLayout">
                        {filteredSchedule.map((item, idx) => {
                            const type = classTypes.find(t => t.id === item.classTypeId);
                            return (
                                <motion.div
                                    layout
                                    key={item.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.8, delay: idx * 0.05 }}
                                    className="bg-white p-10 rounded-[3rem] border-silk shadow-xl hover:shadow-2xl transition-all duration-700 group"
                                >
                                    <div className="relative h-64 mb-10 overflow-hidden rounded-[2rem]">
                                        <img src={item.image || type?.image} className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110" alt={type?.name} />
                                        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[9px] font-bold tracking-widest uppercase">
                                            {item.date}
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="text-[10px] font-bold tracking-[0.4em] text-accent-gold uppercase">{type?.category || 'Yoga Ritual'}</div>
                                        <h4 className="text-2xl font-cinzel font-bold text-primary-900 uppercase group-hover:text-accent-gold transition-colors">{type?.name}</h4>
                                        
                                        <div className="flex items-center gap-8 text-[11px] font-bold text-primary-900/40 uppercase tracking-widest">
                                            <div className="flex items-center gap-2"><Clock size={14} /> {item.time}</div>
                                            <div className="flex items-center gap-2"><Users size={14} /> {item.spots}/{item.capacity}</div>
                                        </div>

                                        <button 
                                            onClick={() => addToCart({ id: item.id, name: type?.name || '', price: item.price, type: 'class' })}
                                            className="w-full bg-primary-900/5 hover:bg-primary-900 text-primary-900 hover:text-white py-5 rounded-2xl font-bold text-[10px] tracking-[0.4em] transition-all duration-700 uppercase flex items-center justify-center gap-4 group/btn"
                                        >
                                            {t('nav.booking')} <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                                        </button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Classes;
