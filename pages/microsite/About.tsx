
import React, { useMemo, useState, useEffect } from 'react';
import { SOCIAL_LINKS } from '../../constants';
import { useData } from '../../contexts/DataContext';
import { Instagram, Facebook, Youtube, MessageCircle, ShieldCheck, Edit2, Save, X, Plus, Trash2, Sparkles } from 'lucide-react';
import ImagePicker from '../../components/ImagePicker';
import { useAuth } from '../../contexts/AuthContext';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';

const About: React.FC = () => {
    const { teacherProfile, persona, siteContent, updateSiteContent, updateTeacherProfile } = useData();
    const { user, isAdmin } = useAuth();
    const { t } = useLanguage();
    const [isEditMode, setIsEditMode] = useState(false);
    const [editForm, setEditForm] = useState(siteContent.about);
    const [profileForm, setProfileForm] = useState(teacherProfile);

    const teacherName = user?.name || teacherProfile.name;
    const teacherImage = profileForm.image || user?.avatar;

    useEffect(() => {
        setEditForm(siteContent.about);
        setProfileForm(teacherProfile);
    }, [siteContent.about, teacherProfile]);

    const displayBio = useMemo(() => {
        if (siteContent.about.title && siteContent.about.content) {
            return { title: siteContent.about.title, content: siteContent.about.content };
        }
        const variants = persona?.variants || [];
        if (variants.length === 0) return { title: `OUR JOURNEY`, content: "Discover the path of mindfulness and strength." };
        return variants[0].about;
    }, [persona, siteContent.about]);

    const handleSave = () => {
        updateSiteContent({ about: editForm });
        updateTeacherProfile(profileForm);
        setIsEditMode(false);
    };

    return (
        <div className="relative overflow-hidden bg-[#FDFCFB]">
            {/* Cinematic Background Image Section */}
            <section className="relative h-[60vh] w-full overflow-hidden rounded-b-[8rem] shadow-2xl">
                <img 
                    src="assets/images/teacher-about.jpg" 
                    className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] brightness-75" 
                    alt="Teacher Philosophy"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-primary-900/40 via-transparent to-primary-900/20"></div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5 }}
                        className="text-center space-y-6"
                    >
                        <div className="inline-flex items-center gap-4 px-6 py-2 bg-white/10 backdrop-blur-xl text-white border border-white/20 rounded-full text-[10px] font-bold tracking-[0.6em] uppercase">
                            <Sparkles size={14} className="text-accent-gold" /> {t('nav.about')}
                        </div>
                        <h2 className="text-6xl md:text-8xl font-cinzel font-bold text-white uppercase tracking-widest">{displayBio.title}</h2>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <div className="pt-24 pb-48 px-12 max-w-7xl mx-auto relative z-10">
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
                    </motion.div>
                )}

                <div className="grid md:grid-cols-12 gap-24 items-start">
                    {/* Image Side */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="md:col-span-5 relative"
                    >
                        <div className={`relative p-4 bg-white shadow-[0_80px_100px_-20px_rgba(75,93,67,0.1)] rounded-[4rem] border-silk group ${isEditMode ? 'ring-4 ring-accent-gold' : ''}`}>
                            <div className="overflow-hidden rounded-[3rem] relative h-[700px] shadow-inner">
                                {isEditMode ? (
                                    <ImagePicker
                                        onSelect={(image) => setProfileForm({ ...profileForm, image })}
                                        currentImage={teacherImage}
                                    />
                                ) : (
                                    <img
                                        src={teacherImage}
                                        alt={teacherName}
                                        className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-105"
                                    />
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Text Side */}
                    <div className="md:col-span-7 space-y-16">
                        {isEditMode ? (
                            <div className="space-y-8">
                                <input
                                    type="text"
                                    value={editForm.title || ''}
                                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                                    className="w-full bg-white border-silk rounded-2xl px-8 py-6 text-4xl font-cinzel text-primary-900 outline-none shadow-xl"
                                    placeholder="Story Title"
                                />
                                <textarea
                                    value={editForm.content || ''}
                                    onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                                    className="w-full bg-white border-silk rounded-2xl px-8 py-6 text-xl font-light text-primary-900/60 outline-none shadow-xl h-64 leading-relaxed"
                                    placeholder="Your philosophy..."
                                />
                            </div>
                        ) : (
                            <div className="space-y-12">
                                <h3 className="text-4xl md:text-6xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter leading-tight">
                                    <span className="text-accent-gold italic font-light block mb-4">Embodying</span>
                                    {displayBio.title}
                                </h3>
                                <div className="space-y-10">
                                    <p className="text-2xl font-light text-primary-900/60 leading-relaxed italic border-l-2 border-accent-gold/20 pl-10">
                                        {displayBio.content}
                                    </p>
                                </div>
                            </div>
                        )}
                        
                        {/* Expertise Bento */}
                        <div className="grid grid-cols-2 gap-8">
                            {teacherProfile.specialties.map((spec, idx) => (
                                <div key={idx} className="bg-white/40 backdrop-blur-md p-10 rounded-[3rem] border-silk shadow-lg">
                                    <ShieldCheck size={24} className="text-accent-gold mb-6" />
                                    <div className="text-[10px] font-bold tracking-[0.4em] text-primary-900/30 uppercase mb-2">Expertise</div>
                                    <div className="text-lg font-cinzel font-bold text-primary-900">{spec}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
