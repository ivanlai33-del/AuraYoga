
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowLeft, Layout, Type, Palette, Save, Rocket, Info, ChevronRight, CheckCircle2, Monitor, Smartphone, Wand2, ShieldCheck, Zap, X } from 'lucide-react';
import { THEMES } from '../../constants';
import { motion, AnimatePresence } from 'framer-motion';

const PortalBuilder: React.FC = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

    // Draft State
    const [brandName, setBrandName] = useState('');
    const [tags, setTags] = useState<string[]>(['專業', '優雅', '高效率']);
    const [tagInput, setTagInput] = useState('');
    const [selectedTheme, setSelectedTheme] = useState('pure-lake');
    const [isGenerating, setIsGenerating] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<'pro' | 'business'>('pro');

    const PLANS = [
        {
            id: 'pro',
            name: 'Professional Pro',
            price: '880',
            features: ['Premium Microsite', 'AI Reservation Engine', 'LINE Pay Integration', 'Base Analytics']
        }
    ];

    const handleAddTag = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && tagInput.trim()) {
            if (!tags.includes(tagInput.trim())) {
                setTags([...tags, tagInput.trim()]);
            }
            setTagInput('');
        }
    };

    const removeTag = (tag: string) => {
        setTags(tags.filter(t => t !== tag));
    };

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            setStep(2);
        }, 1500);
    };

    const previewUrl = `/#/?preview=true&brandName=${encodeURIComponent(brandName)}&tags=${encodeURIComponent(tags.join(','))}&theme=${selectedTheme}`;

    return (
        <div className="h-screen flex flex-col bg-[#FDFCFB] text-primary-900 font-sans selection:bg-accent-gold/20 overflow-hidden">
            {/* Header - Studio Aesthetic */}
            <motion.header 
                initial={{ y: -50 }}
                animate={{ y: 0 }}
                className="h-20 bg-white/40 backdrop-blur-3xl border-b border-accent-gold/10 px-8 flex justify-between items-center shrink-0 z-50 shadow-sm"
            >
                <div className="flex items-center gap-6">
                    <button onClick={() => navigate('/portal')} className="w-10 h-10 rounded-full border border-accent-gold/10 flex items-center justify-center text-primary-900/30 hover:text-primary-900 hover:border-primary-900 transition-all duration-700 group">
                        <ArrowLeft size={18} strokeWidth={1} className="group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <div className="h-6 w-[1px] bg-accent-gold/10"></div>
                    <div className="flex items-center gap-4">
                        <span className="font-cinzel font-bold text-lg tracking-[0.2em] uppercase">Aura Atelier</span>
                        <div className="px-4 py-1 bg-accent-gold/5 text-accent-gold text-[9px] font-bold rounded-full tracking-[0.2em] border border-accent-gold/10 animate-pulse">DESIGN ENGINE ACTIVE</div>
                    </div>
                </div>

                <div className="flex items-center gap-8">
                    <div className="flex bg-primary-900/5 p-1 rounded-2xl border border-accent-gold/10">
                        <button
                            onClick={() => setViewMode('desktop')}
                            className={`p-2.5 rounded-xl transition-all duration-700 ${viewMode === 'desktop' ? 'bg-white shadow-xl text-primary-900 scale-105' : 'text-primary-900/20'}`}
                            title="Desktop View"
                        >
                            <Monitor size={18} strokeWidth={1.5} />
                        </button>
                        <button
                            onClick={() => setViewMode('mobile')}
                            className={`p-2.5 rounded-xl transition-all duration-700 ${viewMode === 'mobile' ? 'bg-white shadow-xl text-primary-900 scale-105' : 'text-primary-900/20'}`}
                            title="Mobile View"
                        >
                            <Smartphone size={18} strokeWidth={1.5} />
                        </button>
                    </div>
                    <button className="bg-primary-900 text-white px-10 py-3 rounded-full text-[10px] font-bold tracking-[0.4em] shadow-2xl shadow-primary-900/20 hover:bg-accent-gold transition-all duration-1000 flex items-center gap-4 uppercase">
                        <Rocket size={16} strokeWidth={1} /> Manifest Brand
                    </button>
                </div>
            </motion.header>

            <main className="flex-grow flex overflow-hidden">
                {/* Editor Panel - Editorial Sidebar */}
                <aside className="w-[450px] bg-white border-r border-accent-gold/10 flex flex-col shrink-0 overflow-y-auto relative z-40">
                    <div className="p-12 space-y-16">
                        {/* Stepper - Minimalist Silk */}
                        <div className="flex gap-4 items-center">
                            {[1, 2, 3].map(i => (
                                <React.Fragment key={i}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-700 ${i <= step ? 'bg-primary-900 text-white shadow-xl' : 'bg-primary-900/5 text-primary-900/20'}`}>
                                        {i}
                                    </div>
                                    {i < 3 && <div className={`h-[1px] flex-1 transition-all duration-1000 ${i < step ? 'bg-accent-gold' : 'bg-accent-gold/10'}`} />}
                                </React.Fragment>
                            ))}
                        </div>

                        <AnimatePresence mode="wait">
                            {/* Step 1: Branding */}
                            {step === 1 && (
                                <motion.div 
                                    key="step1"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="space-y-12"
                                >
                                    <div>
                                        <div className="text-accent-gold font-bold text-[10px] tracking-[0.5em] uppercase mb-4">FOUNDATION</div>
                                        <h2 className="text-4xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter leading-none mb-6 flex items-center gap-4">
                                            Define Essence
                                        </h2>
                                        <p className="text-lg font-light text-primary-900/40 italic">Imprint your brand identity into the AI neural network.</p>
                                    </div>

                                    <div className="space-y-10">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-bold text-primary-900/20 uppercase tracking-[0.4em] ml-4">Brand Lineage (Name)</label>
                                            <input
                                                type="text"
                                                className="w-full bg-primary-900/5 border border-accent-gold/10 rounded-2xl px-8 py-5 font-cinzel font-bold text-primary-900 focus:bg-white focus:border-accent-gold outline-none transition-all duration-700 shadow-inner focus:shadow-2xl"
                                                placeholder="e.g. Lanny Yoga Atelier"
                                                value={brandName}
                                                onChange={(e) => setBrandName(e.target.value)}
                                            />
                                        </div>

                                        <div className="space-y-4">
                                            <label className="text-[10px] font-bold text-primary-900/20 uppercase tracking-[0.4em] ml-4">Spiritual Tags (AI Core)</label>
                                            <div className="flex flex-wrap gap-3 mb-4">
                                                <AnimatePresence>
                                                    {tags.map(tag => (
                                                        <motion.span 
                                                            key={tag} 
                                                            initial={{ scale: 0 }}
                                                            animate={{ scale: 1 }}
                                                            exit={{ scale: 0 }}
                                                            className="bg-primary-900 text-white px-5 py-2 rounded-full text-[10px] font-bold tracking-widest flex items-center gap-3 group/tag shadow-lg"
                                                        >
                                                            {tag}
                                                            <button onClick={() => removeTag(tag)} className="hover:text-accent-gold transition-colors"><X size={12} /></button>
                                                        </motion.span>
                                                    ))}
                                                </AnimatePresence>
                                            </div>
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    className="w-full bg-primary-900/5 border border-accent-gold/10 rounded-2xl px-8 py-5 font-cinzel text-sm focus:bg-white focus:border-accent-gold outline-none transition-all duration-700"
                                                    placeholder="Enter #Vibe and hit Enter..."
                                                    value={tagInput}
                                                    onChange={(e) => setTagInput(e.target.value)}
                                                    onKeyDown={handleAddTag}
                                                />
                                                <Zap size={18} className="absolute right-6 top-5 text-accent-gold/20" />
                                            </div>
                                        </div>

                                        <motion.div 
                                            whileHover={{ scale: 1.02 }}
                                            className="p-8 bg-accent-gold/5 rounded-[2.5rem] border border-accent-gold/10 relative overflow-hidden group"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                            <div className="flex items-start gap-4 relative z-10">
                                                <Sparkles size={20} className="text-accent-gold mt-1 shrink-0" strokeWidth={1} />
                                                <p className="text-[11px] text-primary-900/60 leading-relaxed tracking-widest italic uppercase">
                                                    <strong>Aura Insight:</strong> These markers inform the AI's chromatic palette and editorial narrative generation.
                                                </p>
                                            </div>
                                        </motion.div>
                                    </div>

                                    <button
                                        onClick={handleGenerate}
                                        disabled={!brandName || isGenerating}
                                        className="w-full bg-primary-900 text-white py-6 rounded-full font-bold text-[11px] tracking-[0.6em] flex items-center justify-center gap-6 shadow-2xl shadow-primary-900/20 hover:bg-accent-gold transition-all duration-1000 disabled:opacity-50 uppercase group"
                                    >
                                        {isGenerating ? (
                                            <>Synthesizing <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div></>
                                        ) : (
                                            <>Manifest Sanctuary <ChevronRight size={18} strokeWidth={1} className="group-hover:translate-x-2 transition-transform" /></>
                                        )}
                                    </button>
                                </motion.div>
                            )}

                            {/* Step 2: Theme Selection */}
                            {step === 2 && (
                                <motion.div 
                                    key="step2"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="space-y-12"
                                >
                                    <div>
                                        <div className="text-accent-gold font-bold text-[10px] tracking-[0.5em] uppercase mb-4">ATMOSPHERE</div>
                                        <h2 className="text-4xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter leading-none mb-6">Visual Harmonics</h2>
                                        <p className="text-lg font-light text-primary-900/40 italic">Select the chromatic vibration that resonates with your teaching.</p>
                                    </div>

                                    <div className="space-y-4 h-[400px] pr-4 overflow-y-auto scrollbar-hide">
                                        {Object.entries(THEMES).map(([id, theme]) => (
                                            <button
                                                key={id}
                                                onClick={() => setSelectedTheme(id)}
                                                className={`p-6 rounded-[2.5rem] border-silk flex items-center justify-between transition-all duration-700 group relative overflow-hidden ${selectedTheme === id ? 'bg-primary-900 text-white shadow-2xl scale-[1.02]' : 'bg-white/50 opacity-60 hover:opacity-100 hover:border-accent-gold'}`}
                                            >
                                                {selectedTheme === id && (
                                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-light-sweep"></div>
                                                )}
                                                <div className="flex items-center gap-6 relative z-10">
                                                    <div
                                                        className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-transform group-hover:rotate-6"
                                                        style={{ backgroundColor: theme.colors.primary }}
                                                    >
                                                        <CheckCircle2 size={24} className={selectedTheme === id ? 'opacity-100' : 'opacity-0'} />
                                                    </div>
                                                    <div className="text-left">
                                                        <p className={`text-[11px] font-bold tracking-[0.3em] uppercase ${selectedTheme === id ? 'text-accent-gold' : 'text-primary-900'}`}>{theme.name}</p>
                                                        <p className={`text-[10px] tracking-[0.1em] uppercase mt-1 ${selectedTheme === id ? 'text-white/40' : 'text-primary-900/20'}`}>Chromatic Aura</p>
                                                    </div>
                                                </div>
                                                <div className="flex -space-x-3 relative z-10">
                                                    <div className="w-6 h-6 rounded-full border-2 border-white shadow-lg" style={{ backgroundColor: theme.colors.primary }}></div>
                                                    <div className="w-6 h-6 rounded-full border-2 border-white shadow-lg" style={{ backgroundColor: theme.colors.secondary }}></div>
                                                    <div className="w-6 h-6 rounded-full border-2 border-white shadow-lg" style={{ backgroundColor: theme.colors.accent }}></div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>

                                    <div className="flex gap-6 pt-8">
                                        <button
                                            onClick={() => setStep(1)}
                                            className="flex-1 py-6 border border-accent-gold/20 rounded-full text-[11px] font-bold tracking-[0.4em] text-primary-900 uppercase hover:bg-white transition-all duration-700"
                                        >
                                            Return
                                        </button>
                                        <button
                                            onClick={() => setStep(3)}
                                            className="flex-1 bg-primary-900 text-white py-6 rounded-full text-[11px] font-bold tracking-[0.4em] uppercase hover:bg-accent-gold transition-all duration-1000 shadow-2xl"
                                        >
                                            Advance
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {/* Step 3: Activation */}
                            {step === 3 && (
                                <motion.div 
                                    key="step3"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="space-y-12"
                                >
                                    <div className="text-center p-12 bg-primary-900 text-white rounded-[4rem] border-silk shadow-2xl relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-10 opacity-10 animate-enso-breathe"><Sparkles size={120} /></div>
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-light-sweep"></div>
                                        <div className="w-20 h-20 bg-white rounded-3xl shadow-2xl flex items-center justify-center text-accent-gold mx-auto mb-10 transition-transform duration-1000 group-hover:rotate-12">
                                            <ShieldCheck size={40} strokeWidth={1} />
                                        </div>
                                        <h2 className="text-4xl font-cinzel font-bold uppercase tracking-widest mb-6">Fitting Complete</h2>
                                        <p className="text-sm font-light text-white/50 tracking-widest leading-relaxed uppercase italic">
                                            Your sanctuary architecture is stabilized. Initialize production protocols to go live.
                                        </p>
                                    </div>

                                    <div className="space-y-8">
                                        <h3 className="text-[10px] font-bold text-primary-900/20 uppercase tracking-[0.5em] ml-4">Sacred Inclusions</h3>
                                        <ul className="space-y-6">
                                            {[
                                                'Bespoke Sanctuary URL Architecture',
                                                'Integrated LINE Pay Energy Flow',
                                                'AI Strategic Growth Dashboard',
                                                'Silk Sanctuary Dynamic Theme Engine'
                                            ].map((item, idx) => (
                                                <motion.li 
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    className="flex items-center gap-6 text-[11px] font-bold tracking-[0.2em] text-primary-900/60 uppercase"
                                                >
                                                    <div className="w-8 h-8 bg-accent-gold/10 text-accent-gold rounded-xl flex items-center justify-center"><CheckCircle2 size={16} strokeWidth={1} /></div>
                                                    {item}
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="flex flex-col gap-6 pt-10">
                                        <button
                                            className="w-full bg-primary-900 text-white py-7 rounded-full font-bold text-[13px] tracking-[0.6em] shadow-2xl shadow-primary-900/20 hover:bg-accent-gold transition-all duration-1000 uppercase"
                                        >
                                            Initialize Ascension (NT$900/mo)
                                        </button>
                                        <button
                                            onClick={() => setStep(2)}
                                            className="w-full py-4 text-primary-900/20 font-bold text-[10px] tracking-[0.5em] uppercase hover:text-primary-900 transition-all"
                                        >
                                            Re-Examine Atmosphere
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </aside>

                {/* Preview Panel - Immersive Workspace */}
                <div className="flex-grow flex items-center justify-center p-16 bg-[#F5F3F1] relative overflow-hidden">
                    {/* Background Texture */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4B5D43 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
                    
                    {/* Floating Glows */}
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent-gold/10 rounded-full blur-[100px] animate-silk-flow-1"></div>
                    <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-900/5 rounded-full blur-[100px] animate-silk-flow-2"></div>

                    {/* Device Frame with Motion */}
                    <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className={`bg-white shadow-[0_80px_150px_-30px_rgba(75,93,67,0.3)] transition-all duration-1000 overflow-hidden relative border-[12px] border-primary-900/90 ${viewMode === 'desktop' ? 'w-full max-w-6xl aspect-video rounded-[4rem]' : 'w-[400px] h-[750px] rounded-[5rem]'}`}
                    >
                        {/* URL Bar - Atelier Style */}
                        <div className="h-14 bg-primary-900/5 border-b border-accent-gold/10 flex items-center px-8 gap-6">
                            <div className="flex gap-2.5">
                                <div className="w-3 h-3 rounded-full bg-accent-gold/20"></div>
                                <div className="w-3 h-3 rounded-full bg-accent-gold/20"></div>
                                <div className="w-3 h-3 rounded-full bg-accent-gold/20"></div>
                            </div>
                            <div className="bg-white/60 backdrop-blur-md border border-accent-gold/20 text-[10px] text-primary-900/40 font-bold tracking-[0.2em] rounded-xl px-6 py-2 flex-grow truncate flex items-center gap-4 uppercase">
                                <ShieldCheck size={12} className="text-accent-gold" />
                                aura.sanctuary/v/{brandName.toLowerCase().replace(/\s+/g, '-') || 'unnamed-essence'}
                            </div>
                        </div>

                        {/* Iframe with Motion Transition */}
                        <div className="w-full h-full bg-white relative">
                            <iframe
                                key={previewUrl}
                                src={previewUrl}
                                className="w-full h-full border-none"
                                title="Atelier Preview"
                                style={{ height: 'calc(100% - 56px)' }}
                            />
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default PortalBuilder;
