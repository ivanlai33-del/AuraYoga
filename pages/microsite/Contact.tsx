
import React, { useState, useMemo, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Briefcase, Users, Handshake, User, Sparkles, MessageCircle, Instagram, Youtube, Facebook, Edit, Save, Plus, Trash, Layout } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../constants';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import ImagePicker from '../../components/ImagePicker';

const Contact: React.FC = () => {
    const { persona, siteContent, updateSiteContent, addInquiry } = useData();
    const { user, isAdmin } = useAuth();
    const brandName = user?.name || 'AURAYOGA';

    const [isEditMode, setIsEditMode] = useState(false);
    const [selectedType, setSelectedType] = useState('community');
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        message: ''
    });
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const contactInfo = siteContent.contact?.info || {
        phone: CONTACT_INFO.phone,
        address: CONTACT_INFO.address,
        email: CONTACT_INFO.email,
        line: CONTACT_INFO.line,
        googleMapsUrl: CONTACT_INFO.googleMapsUrl
    };

    const contactOptions = siteContent.contact?.options || {
        community: true,
        corporate: true,
        product: true,
        private: true,
        workshop: true,
        general: true
    };

    const customLocations = siteContent.contact?.locations || [];

    const displayIntro = siteContent.contact?.intro || (
        persona?.variants && persona.variants.length > 0
            ? persona.variants[0].contactIntro
            : "期待與您的合作！"
    );

    const cooperationTypes = [
        { id: 'community', label: 'COMMUNITY', icon: <Users size={16} /> },
        { id: 'corporate', label: 'CORPORATE', icon: <Briefcase size={16} /> },
        { id: 'product', label: 'BRANDING', icon: <Handshake size={16} /> },
        { id: 'private', label: 'PRIVATE', icon: <User size={16} /> },
        { id: 'workshop', label: 'WORKSHOP', icon: <Sparkles size={16} /> },
        { id: 'general', label: 'GENERAL', icon: <MessageCircle size={16} /> },
    ];

    const handleUpdateInfo = (key: keyof typeof contactInfo, value: string) => {
        updateSiteContent({
            contact: {
                ...siteContent.contact,
                info: { ...contactInfo, [key]: value }
            }
        });
    };

    const handleUpdateIntro = (val: string) => {
        updateSiteContent({
            contact: { ...siteContent.contact, intro: val }
        });
    };

    const handleBgChange = (url: string) => {
        updateSiteContent({
            contact: { ...siteContent.contact, backgroundImage: url }
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitStatus('submitting');
        await new Promise(resolve => setTimeout(resolve, 1000));
        try {
            addInquiry({
                id: Date.now().toString(),
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                message: formData.message,
                type: 'cooperation',
                status: 'new',
                date: new Date().toISOString()
            });
            setSubmitStatus('success');
            setFormData({ name: '', phone: '', email: '', message: '' });
            setTimeout(() => setSubmitStatus('idle'), 3000);
        } catch (err) {
            setSubmitStatus('error');
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-8 py-20 pb-32 relative">
            {isAdmin && (
                <div className="fixed bottom-10 right-10 z-50 flex flex-col gap-3">
                    <button
                        onClick={() => setIsEditMode(!isEditMode)}
                        className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all ${isEditMode ? 'bg-primary-500 text-white' : 'bg-primary-900 text-white hover:scale-110'}`}
                    >
                        {isEditMode ? <Save size={24} /> : <Edit size={24} />}
                    </button>
                </div>
            )}

            {isEditMode && (
                <div className="mb-12 p-8 bg-white/50 backdrop-blur-xl rounded-[3rem] border border-dashed border-accent-gold/20 animate-fade-in">
                    <div className="flex items-center gap-4 mb-8">
                        <Layout size={20} className="text-accent-gold" />
                        <h3 className="font-cinzel font-bold text-primary-900 uppercase tracking-widest">Page Configuration</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <ImagePicker
                            label="Background Imagery"
                            value={siteContent.contact?.backgroundImage || ''}
                            onChange={handleBgChange}
                            aspectRatio="video"
                        />
                        <div className="space-y-4">
                            <label className="text-[10px] font-bold tracking-widest text-primary-900/40 uppercase">Introduction Copy</label>
                            <textarea
                                value={displayIntro}
                                onChange={(e) => handleUpdateIntro(e.target.value)}
                                rows={4}
                                className="w-full bg-white border border-accent-gold/10 rounded-2xl p-4 text-sm font-light leading-relaxed outline-none focus:border-primary-500"
                            />
                        </div>
                    </div>
                </div>
            )}

            <div className="grid lg:grid-cols-12 gap-16 items-start">
                {/* Left Column: Visual & Info */}
                <div className="lg:col-span-5 space-y-12 animate-fade-in">
                    <div className="relative rounded-[4rem] overflow-hidden border-silk aspect-[4/5] shadow-2xl group">
                        <img
                            src={siteContent.contact?.backgroundImage || "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}
                            className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                            alt="Studio"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent"></div>
                        
                        <div className="absolute bottom-12 left-12 right-12 text-white">
                            <div className="w-12 h-[1px] bg-accent-gold mb-6"></div>
                            <h2 className="text-3xl font-cinzel font-bold uppercase mb-2 tracking-tight">Visit Our Sanctuary</h2>
                            <p className="text-sm font-light opacity-80 tracking-widest">{contactInfo.address}</p>
                            <a
                                href={contactInfo.googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-8 inline-flex items-center gap-4 text-[10px] font-bold tracking-[0.4em] uppercase hover:text-accent-gold transition-colors"
                            >
                                Get Directions <ArrowRight size={14} />
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
                        <div className="space-y-2">
                            <span className="text-[10px] font-bold tracking-[0.3em] text-accent-gold uppercase">Call Us</span>
                            <p className="text-lg font-cinzel font-bold text-primary-900">{contactInfo.phone}</p>
                        </div>
                        <div className="space-y-2">
                            <span className="text-[10px] font-bold tracking-[0.3em] text-accent-gold uppercase">Email Us</span>
                            <p className="text-lg font-cinzel font-bold text-primary-900 lowercase">{contactInfo.email}</p>
                        </div>
                    </div>

                    <div className="flex gap-6 px-4">
                        {[
                            { icon: MessageCircle, url: SOCIAL_LINKS.line, color: 'hover:text-green-500' },
                            { icon: Instagram, url: SOCIAL_LINKS.instagram, color: 'hover:text-pink-500' },
                            { icon: Facebook, url: SOCIAL_LINKS.facebook, color: 'hover:text-blue-500' },
                            { icon: Youtube, url: SOCIAL_LINKS.youtube, color: 'hover:text-red-500' }
                        ].map((social, idx) => (
                            <a
                                key={idx}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`w-12 h-12 rounded-full border border-accent-gold/10 flex items-center justify-center text-primary-900/40 transition-all duration-500 hover:border-primary-500 ${social.color}`}
                            >
                                <social.icon size={18} strokeWidth={1.5} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Right Column: Inquiry Form */}
                <div className="lg:col-span-7 bg-white/80 backdrop-blur-xl rounded-[4rem] p-12 border border-accent-gold/10 shadow-2xl animate-fade-in-up">
                    <div className="mb-12">
                        <div className="text-accent-gold font-bold text-[10px] tracking-[0.4em] mb-4 uppercase">Direct Inquiry</div>
                        <h2 className="text-4xl font-cinzel font-bold text-primary-900 uppercase mb-6 tracking-tight">Connect with {brandName}</h2>
                        <p className="text-lg font-light text-primary-900/50 leading-relaxed italic border-l-2 border-accent-gold/30 pl-8">
                            "{displayIntro}"
                        </p>
                    </div>

                    {submitStatus === 'success' ? (
                        <div className="py-20 text-center space-y-6 animate-fade-in">
                            <div className="w-20 h-20 bg-primary-900/5 rounded-full flex items-center justify-center mx-auto">
                                <Send size={32} className="text-accent-gold" />
                            </div>
                            <h3 className="text-2xl font-cinzel font-bold text-primary-900 uppercase">Message Received</h3>
                            <p className="text-primary-900/40 font-light tracking-widest uppercase text-sm">We will connect with you shortly.</p>
                        </div>
                    ) : (
                        <form className="space-y-10" onSubmit={handleSubmit}>
                            <div className="space-y-6">
                                <label className="block text-[10px] font-bold tracking-[0.4em] text-primary-900/40 uppercase ml-2">Nature of Inquiry</label>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {cooperationTypes.map((type) => {
                                        const isVisible = contactOptions[type.id as keyof typeof contactOptions];
                                        if (!isVisible && !isEditMode) return null;
                                        return (
                                            <button
                                                key={type.id}
                                                type="button"
                                                className={`
                                                    p-4 rounded-3xl border transition-all duration-700 flex flex-col items-center gap-3
                                                    ${selectedType === type.id
                                                        ? 'border-primary-900 bg-primary-900 text-white shadow-xl'
                                                        : 'border-accent-gold/10 bg-white text-primary-900/40 hover:border-primary-900'
                                                    }
                                                `}
                                                onClick={() => setSelectedType(type.id)}
                                            >
                                                <div className="opacity-80">{type.icon}</div>
                                                <span className="text-[10px] font-bold tracking-widest">{type.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-transparent border-b border-accent-gold/20 py-4 font-cinzel font-bold text-primary-900 focus:border-primary-500 outline-none transition-colors"
                                            placeholder="NAME"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full bg-transparent border-b border-accent-gold/20 py-4 font-cinzel font-bold text-primary-900 focus:border-primary-500 outline-none transition-colors"
                                            placeholder="PHONE"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <textarea
                                        rows={4}
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full bg-primary-900/5 rounded-3xl p-8 font-light text-primary-900/70 border border-accent-gold/10 focus:border-primary-500 outline-none transition-colors resize-none leading-relaxed"
                                        placeholder="Tell us about your intentions..."
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={submitStatus === 'submitting'}
                                className={`
                                    w-full py-6 rounded-full font-bold tracking-[0.5em] uppercase transition-all duration-700 shadow-2xl
                                    ${submitStatus === 'submitting'
                                        ? 'bg-primary-900/10 text-primary-900/20 cursor-wait'
                                        : 'bg-primary-900 text-white hover:bg-primary-500 shadow-primary-900/20 hover:-translate-y-1'
                                    }
                                `}
                            >
                                {submitStatus === 'submitting' ? 'COMMUNICATING...' : 'SEND INQUIRY'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Contact;
