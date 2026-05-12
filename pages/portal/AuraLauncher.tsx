
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Layout, Rocket, Users, ChevronRight, Zap, Target, ShieldCheck, ArrowRight, BarChart2, Edit2, Save, X, ImageIcon, Globe, Check } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import ImagePicker from '../../components/ImagePicker';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import liff from '@line/liff';

const HERO_VARIANTS = [
    {
        title: ["讓你的瑜伽專業", "化身為頂尖數位品牌"],
        subtitle: "不再只是在群組喊課。透過 AuraYoga，擁有具備 AI 智慧預約、病毒式裂變系統與專業財務分析的個人網站。"
    },
    {
        title: ["打造專屬妳的", "絲綢聖殿"],
        subtitle: "將妳的教學哲學，編織進精品級的數位空間。專為高端導師設計的品牌管家，讓經營變得如呼吸般自然。"
    },
    {
        title: ["超越傳統經營", "擁抱 AI 智慧管理"],
        subtitle: "自動化課表、智慧學員追蹤。我們為導師處理繁雜細節，讓妳能專注於最重要的事：教學與自我修煉。"
    },
    {
        title: ["專業導師首選", "全方位數位管家"],
        subtitle: "從預約到金流，從社群經營到學員留存。AuraYoga 是妳事業成長的最強後盾，讓妳的專業被世界看見。"
    },
    {
        title: ["將妳的教學哲學", "編織進精品網頁"],
        subtitle: "藝術家般的視覺呈現，工程師般的嚴謹後台。讓學員從點擊網頁的第一秒起，就感受到妳的專業溫度。"
    }
];

const PRICING_PLANS = [
    {
        id: 'monthly',
        name: '月票方案',
        price: '3,200',
        desc: '短期練習，密集衝刺',
        features: ['30 天無限次數上課', '免費使用瑜伽墊', '線上預約優先權'],
        tag: 'Essential'
    },
    {
        id: 'quarterly',
        name: '季票方案',
        price: '8,800',
        desc: '養成習慣，穩定身心',
        features: ['90 天無限次數上課', '包含所有工作坊優惠', '親友體驗券 1 張'],
        tag: 'Most Popular',
        popular: true
    },
    {
        id: 'yearly',
        name: '年票方案',
        price: '32,000',
        desc: '深度投入，煥然一新',
        features: ['365 天無限次數上課', '專屬置物櫃', 'Aura Yoga 品牌瑜伽墊乙張', '親友體驗券 3 張'],
        tag: 'Master'
    }
];

const AuraLauncher: React.FC = () => {
    const { siteContent, updateSiteContent } = useData();
    const { isAdmin } = useAuth();
    const { t, language } = useLanguage();
    
    // LINE Optimization: Viewport Height Fix
    useEffect(() => {
        const setVh = () => {
            let vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        };
        setVh();
        window.addEventListener('resize', setVh);
        try {
            liff.init({ liffId: "2009094619-PfnWRrRw" }).catch(err => console.warn('LIFF init skipped:', err.message));
        } catch (e) {
            console.warn('LIFF wrapper failed:', e);
        }
        return () => window.removeEventListener('resize', setVh);
    }, []);

    // Parallax Scroll Tracking
    const { scrollY } = useScroll();
    const yLeft = useTransform(scrollY, [0, 1000], [0, -200]);
    const yRight = useTransform(scrollY, [0, 1000], [0, -450]);
    const yFeatures = useTransform(scrollY, [0, 1500], [0, -150]);
    
    // Background and Text States
    const [bgImages, setBgImages] = useState<string[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [textVariant, setTextVariant] = useState(HERO_VARIANTS[0]);
    const [imgSwitchCount, setImgSwitchCount] = useState(0);
    const [selectedPlan, setSelectedPlan] = useState<string | null>('quarterly');

    // Initial Setup
    useEffect(() => {
        const allNums = Array.from({ length: 10 }, (_, i) => i + 1);
        const shuffled = allNums.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 5).map(num => `assets/images/hero-${num}.jpg`);
        setBgImages(selected);
        setTextVariant(HERO_VARIANTS[Math.floor(Math.random() * HERO_VARIANTS.length)]);

        selected.forEach((imgSrc) => {
            const img = new Image();
            img.src = imgSrc;
        });
    }, []);

    // Master Carousel Logic
    useEffect(() => {
        if (bgImages.length <= 1) return;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => {
                const nextIndex = (prev + 1) % bgImages.length;
                setImgSwitchCount((count) => {
                    const nextCount = count + 1;
                    if (nextCount % 2 === 0) {
                        setTextVariant((prevText) => {
                            let nextText;
                            do {
                                nextText = HERO_VARIANTS[Math.floor(Math.random() * HERO_VARIANTS.length)];
                            } while (nextText === prevText);
                            return nextText;
                        });
                    }
                    return nextCount;
                });
                return nextIndex;
            });
        }, 25000);
        return () => clearInterval(timer);
    }, [bgImages]);

    return (
        <div className="min-h-screen bg-[#FDFCFB] text-primary-900 font-sans selection:bg-accent-gold/20 relative overflow-x-hidden flex flex-col" style={{ minHeight: 'calc(var(--vh, 1vh) * 100)' }}>
            
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes auraDrift {
                    0% { transform: translate(0, 0); opacity: 0.4; }
                    25% { transform: translate(20px, -15px); opacity: 0.8; }
                    50% { transform: translate(-15px, 15px); opacity: 0.5; }
                    75% { transform: translate(12px, -8px); opacity: 0.75; }
                    100% { transform: translate(0, 0); opacity: 0.4; }
                }
                .aura-glow-layer-stable {
                    animation: auraDrift 20s infinite ease-in-out;
                    transform-origin: center;
                }
                @keyframes planGlow {
                    0% { box-shadow: 0 0 20px rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.2); }
                    50% { box-shadow: 0 0 50px rgba(255,255,255,0.3); border-color: rgba(255,255,255,0.5); }
                    100% { box-shadow: 0 0 20px rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.2); }
                }
                .plan-selected {
                    animation: planGlow 4s infinite ease-in-out;
                    background: rgba(255, 255, 255, 0.15) !important;
                }
            `}} />

            {/* FIXED BACKGROUND LAYER - TO COVER ALL SECTIONS DURING SCROLL */}
            <motion.div className="fixed inset-0 z-0 overflow-hidden w-screen h-screen">
                <AnimatePresence mode="wait">
                    {bgImages.map((img, idx) => (
                        idx === currentIndex && (
                            <motion.div
                                key={img}
                                initial={{ opacity: 0, scale: 1.15, x: 0 }}
                                animate={{ opacity: 1, scale: 1.25, x: -50 }}
                                exit={{ opacity: 0 }}
                                transition={{ opacity: { duration: 3 }, scale: { duration: 40, ease: "linear" }, x: { duration: 40, ease: "linear" } }}
                                className="absolute inset-0 w-full h-full"
                            >
                                <img src={img} className="w-full h-full object-cover grayscale-0" alt="Atmosphere" style={{ objectPosition: 'center' }} />
                            </motion.div>
                        )
                    ))}
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent z-10"></div>
                {/* Global Soft Overlay */}
                <div className="absolute inset-0 bg-black/20 z-5"></div>
            </motion.div>

            {/* Main Content */}
            <main className="flex-grow z-20 flex flex-col justify-center relative">
                
                {/* HERO AREA */}
                <div className="max-w-[1600px] mx-auto w-full px-8 lg:px-24 py-20 lg:py-40 relative min-h-screen flex items-center">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32 relative w-full">
                        
                        {/* Left Text */}
                        <motion.div 
                            style={{ y: yLeft }}
                            className="flex-[0.7] space-y-12 lg:space-y-16 mt-32 lg:mt-[-450px] lg:ml-[-150px] z-40 relative px-4 lg:px-0"
                        >
                            <AnimatePresence mode="wait">
                                <motion.div 
                                    key={textVariant.title.join('')}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 30 }}
                                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                    className="space-y-8 lg:space-y-12 drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]"
                                >
                                    <h1 className="text-4xl md:text-6xl lg:text-[4.2rem] font-cinzel font-bold text-white tracking-[0.05em] gap-y-4 lg:gap-y-7 leading-tight uppercase flex flex-col">
                                        {textVariant.title.map((line, i) => (
                                            <span key={i} className="whitespace-nowrap">{line}</span>
                                        ))}
                                    </h1>
                                    <div className="space-y-6 lg:space-y-8 max-w-xl">
                                        <p className="text-lg lg:text-xl font-light text-white italic leading-relaxed tracking-wide border-l-4 border-accent-gold pl-6 lg:pl-10">
                                            {textVariant.subtitle}
                                        </p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                            
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1, duration: 1 }}
                                className="flex flex-col sm:flex-row gap-6 lg:gap-10 pt-6"
                            >
                                <Link to="/portal/builder" className="bg-white/90 backdrop-blur-xl text-primary-900 px-12 lg:px-16 py-5 lg:py-7 rounded-2xl font-bold text-[12px] tracking-[0.6em] shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:shadow-[0_0_50px_rgba(255,255,255,0.6)] hover:bg-white transition-all duration-700 uppercase flex items-center justify-center gap-6 group">
                                    START FITTING ROOM <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                                </Link>
                            </motion.div>
                        </motion.div>

                        {/* RIGHT AURA BLOCK */}
                        <motion.div 
                            style={{ y: yRight }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 2.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="flex-[1.3] relative w-full flex items-center justify-center lg:justify-end overflow-visible pt-[250px] lg:pt-[500px] ml-0 z-30 mt-[-200px] lg:mt-0"
                        >
                            <div className="relative text-right max-w-full lg:top-[-150px] top-[-50px]">
                                <div className="relative w-[95vw] lg:w-[1200px] h-[35vw] lg:h-[450px] flex items-center justify-center lg:justify-end overflow-visible">
                                    <svg viewBox="-600 -300 1200 600" className="w-full h-full overflow-visible" preserveAspectRatio="xMidYMid meet">
                                        <defs>
                                            <clipPath id="auraFinalVectorMaskSharp">
                                                <text x="0" y="0" dy=".3em" textAnchor="middle" fontSize="480" fontWeight="900" fontFamily="Cinzel" letterSpacing="-15">AURA</text>
                                            </clipPath>
                                            <filter id="auraGlowPremium" x="-50%" y="-50%" width="200%" height="200%">
                                                <feGaussianBlur stdDeviation="20" />
                                            </filter>
                                        </defs>
                                        <text
                                            x="0" y="0" dy=".3em" textAnchor="middle" fontSize="480" fontWeight="900" fontFamily="Cinzel" letterSpacing="-15"
                                            className="aura-glow-layer-stable"
                                            fill="white"
                                            filter="url(#auraGlowPremium)"
                                            style={{ pointerEvents: 'none' }}
                                        >
                                            AURA
                                        </text>
                                        <AnimatePresence mode="wait">
                                            <motion.image
                                                key={bgImages[currentIndex]}
                                                href={bgImages[currentIndex]}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ duration: 3 }}
                                                x="-600"
                                                y="-300"
                                                width="1200"
                                                height="600"
                                                preserveAspectRatio="xMidYMid slice"
                                                clipPath="url(#auraFinalVectorMaskSharp)"
                                                style={{ filter: 'blur(15px)' }}
                                            />
                                        </AnimatePresence>
                                    </svg>
                                </div>
                                <motion.div className="font-cinzel font-black text-[10vw] lg:text-[12rem] leading-none select-none tracking-[0.3em] mt-2 lg:mt-4 text-white/10 drop-shadow-2xl">
                                    YOGA
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* PHILOSOPHY SECTION */}
                <motion.section id="features" style={{ y: yFeatures }} className="mt-[-650px] lg:mt-[-770px] py-32 lg:py-64 px-8 lg:px-12 relative overflow-hidden z-20">
                    <div className="max-w-[1600px] mx-auto relative z-10 lg:px-24 text-white">
                        <div className="grid lg:grid-cols-12 gap-16 lg:gap-32 items-center">
                            <div className="lg:col-span-5 space-y-12 lg:space-y-16">
                                <div className="text-accent-gold font-bold text-[12px] tracking-[0.8em] uppercase">Philosophy</div>
                                <h2 className="text-4xl lg:text-6xl font-cinzel font-bold text-white uppercase tracking-tighter gap-y-4 leading-tight flex flex-col drop-shadow-lg">
                                    <span className="whitespace-nowrap">專為瑜伽導師</span>
                                    <span className="text-accent-gold italic font-light whitespace-nowrap">量身打造</span>
                                </h2>
                                <p className="text-lg lg:text-xl font-light text-white/80 italic leading-relaxed max-w-xl drop-shadow-md">
                                    超越傳統網頁的侷限。我們為高端導師打造的是一種數位練習場，讓每一位點擊進入的學員，都能在螢幕前感受到您的能量頻率。
                                </p>
                            </div>
                            <div className="lg:col-span-7 grid md:grid-cols-2 gap-6 lg:gap-10">
                                {[
                                    { icon: <Layout size={32} />, title: 'Boutique Layouts', desc: 'Editorial grade design systems.' },
                                    { icon: <Rocket size={32} />, title: 'Viral Growth', desc: 'Engineered for social conversion.' },
                                    { icon: <Target size={32} />, title: 'Precision CRM', desc: 'Know your students better.' },
                                    { icon: <BarChart2 size={32} />, title: 'Revenue AI', desc: 'Predictive financial modeling.' }
                                ].map((item, i) => (
                                    <div key={i} className="p-10 lg:p-16 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] lg:rounded-[5rem] space-y-8 lg:space-y-10 hover:bg-white/10 transition-all duration-1000 group/card shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] hover:shadow-[0_70px_120px_-20px_rgba(0,0,0,0.2)]">
                                        <div className="text-accent-gold transition-transform duration-1000 group-hover/card:rotate-[360deg]">{item.icon}</div>
                                        <div className="space-y-4">
                                            <div className="font-cinzel font-bold text-[14px] tracking-[0.3em] uppercase text-white">{item.title}</div>
                                            <div className="text-[11px] font-light text-white/60 italic leading-relaxed">{item.desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* PRICING SECTION - COMPLETELY FLOATING ON FIXED BG */}
                <section className="py-32 lg:py-64 px-8 lg:px-12 relative z-30">
                    <div className="max-w-[1600px] mx-auto lg:px-24">
                        <div className="text-center space-y-12 mb-32">
                            <div className="text-accent-gold font-bold text-[12px] tracking-[0.8em] uppercase">Subscription</div>
                            <h2 className="text-4xl lg:text-7xl font-cinzel font-bold text-white uppercase tracking-widest drop-shadow-2xl">精品服務方案</h2>
                            <p className="text-white/60 font-light italic tracking-widest">投資您的品牌，讓教學如呼吸般純粹</p>
                        </div>

                        <div className="grid lg:grid-cols-3 gap-10">
                            {PRICING_PLANS.map((plan) => (
                                <motion.div 
                                    key={plan.id}
                                    whileHover={{ y: -20 }}
                                    onClick={() => setSelectedPlan(plan.id)}
                                    className={`relative p-12 lg:p-20 rounded-[4rem] backdrop-blur-3xl border border-white/10 flex flex-col space-y-12 transition-all duration-700 cursor-pointer group ${selectedPlan === plan.id ? 'plan-selected scale-105 z-10' : 'bg-white/5 hover:bg-white/10'}`}
                                >
                                    <div className="space-y-4">
                                        <div className="text-accent-gold text-[11px] font-bold tracking-[0.4em] uppercase">{plan.tag}</div>
                                        <h3 className="text-3xl font-cinzel font-bold text-white uppercase tracking-wide">{plan.name}</h3>
                                        <p className="text-white/50 text-[13px] italic">{plan.desc}</p>
                                    </div>

                                    <div className="flex items-baseline gap-2">
                                        <span className="text-white/40 text-xl font-light">TWD</span>
                                        <span className="text-5xl lg:text-7xl font-cinzel font-black text-white tracking-tighter">{plan.price}</span>
                                    </div>

                                    <div className="space-y-6 flex-grow">
                                        {plan.features.map((feature, i) => (
                                            <div key={i} className="flex items-center gap-4 text-white/70 text-[14px] font-light">
                                                <div className="w-5 h-5 rounded-full bg-accent-gold/20 flex items-center justify-center border border-accent-gold/40">
                                                    <Check size={10} className="text-accent-gold" />
                                                </div>
                                                {feature}
                                            </div>
                                        ))}
                                    </div>

                                    <button className={`w-full py-6 rounded-2xl font-bold tracking-[0.3em] uppercase transition-all duration-700 ${selectedPlan === plan.id ? 'bg-white text-primary-900 shadow-[0_0_40px_rgba(255,255,255,0.4)]' : 'bg-white/10 text-white border border-white/20 hover:bg-white hover:text-primary-900'}`}>
                                        啟動品牌力
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
                
                {/* SPACER TO ENSURE SCROLLABILITY OVER FIXED BG */}
                <div className="h-[20vh]"></div>
            </main>
        </div>
    );
};

export default AuraLauncher;
