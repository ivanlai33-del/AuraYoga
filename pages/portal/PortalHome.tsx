
import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Layout, Rocket, Users, ChevronRight, Zap, Target, ShieldCheck, ArrowRight, BarChart2, Globe, Clock, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const PortalHome: React.FC = () => {
    return (
        <div className="min-h-screen bg-[#FDFCFB] text-primary-900 font-sans selection:bg-accent-gold/20 selection:text-primary-900 overflow-hidden">
            {/* Nav - Premium Minimalist */}
            <motion.nav 
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 w-full z-[100] bg-white/40 backdrop-blur-3xl border-b border-accent-gold/10 px-10 py-6 flex justify-between items-center"
            >
                <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 bg-primary-900 rounded-2xl flex items-center justify-center text-accent-gold shadow-2xl transition-transform group-hover:rotate-12">
                        <Sparkles size={20} strokeWidth={1} />
                    </div>
                    <span className="font-cinzel font-bold text-2xl tracking-[0.2em] uppercase">AuraYoga<span className="text-accent-gold">.</span></span>
                </div>
                <div className="hidden md:flex gap-12 text-[10px] font-bold tracking-[0.4em] text-primary-900/40 uppercase">
                    <a href="#features" className="hover:text-primary-900 transition-colors">Architecture</a>
                    <a href="#solutions" className="hover:text-primary-900 transition-colors">Philosophy</a>
                    <a href="#pricing" className="hover:text-primary-900 transition-colors">Investment</a>
                </div>
                <div className="flex items-center gap-8">
                    <button className="text-[10px] font-bold tracking-[0.4em] text-primary-900/40 hover:text-primary-900 transition-colors">登入體驗</button>
                    <Link to="/portal/builder" className="bg-primary-900 text-white px-10 py-3 rounded-full text-[12px] font-bold tracking-[0.2em] shadow-2xl shadow-primary-900/20 hover:bg-accent-gold transition-all duration-700">
                        免費註冊
                    </Link>
                </div>
            </motion.nav>

            {/* Hero Section - Silk Sanctuary B2B */}
            <header className="pt-48 pb-32 px-10 max-w-7xl mx-auto flex flex-col items-center text-center relative">
                {/* Background Decoration */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-full -z-10">
                    <div className="absolute top-0 left-1/4 w-[40rem] h-[40rem] bg-accent-gold/5 rounded-full blur-[120px] animate-silk-flow-1"></div>
                    <div className="absolute top-40 right-1/4 w-[30rem] h-[30rem] bg-primary-900/5 rounded-full blur-[100px] animate-silk-flow-2"></div>
                </div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-4 px-6 py-2 bg-white/60 backdrop-blur-xl border-silk rounded-full text-[12px] font-bold tracking-[0.2em] text-accent-gold mb-12 shadow-xl"
                >
                    <Zap size={14} className="animate-pulse" /> 專為瑜伽與美業職人打造的數位工作室
                </motion.div>

                <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="text-5xl md:text-7xl font-bold tracking-tight mb-12 leading-[1.2]"
                >
                    告別繁雜行政 <br />
                    <span className="italic font-light text-accent-gold">打造高質感個人品牌</span>
                </motion.h1>

                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="text-xl font-light text-primary-900/60 max-w-3xl mb-16 leading-relaxed"
                >
                    不只是預約系統，更是專屬於你的「數位工作室」。整合課程管理、LINE CRM 與個人嚴選商城，讓您專注於每一次的呼吸與教學。
                </motion.p>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-6 mb-32"
                >
                    <Link to="/portal/builder" className="bg-primary-900 text-white px-12 py-5 rounded-2xl font-bold text-[14px] tracking-[0.1em] shadow-2xl shadow-primary-900/20 hover:bg-accent-gold transition-all duration-1000 flex items-center gap-4 group">
                        免費體驗 14 天 <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                    </Link>
                    <button className="px-12 py-5 border border-accent-gold/20 rounded-2xl font-bold text-[14px] tracking-[0.1em] text-primary-900 hover:bg-white transition-all duration-700 shadow-xl shadow-transparent hover:shadow-accent-gold/5">
                        查看成功案例
                    </button>
                </motion.div>

                {/* Dashboard Preview - Bento Style */}
                <motion.div 
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full max-w-6xl rounded-[4rem] overflow-hidden shadow-[0_80px_150px_-30px_rgba(75,93,67,0.2)] border-silk aspect-video group"
                >
                    <div className="absolute inset-0 bg-primary-900/5 group-hover:opacity-0 transition-opacity duration-1000 z-10"></div>
                    <img
                        src="https://images.unsplash.com/photo-1545208393-216929e38f68?q=80&w=2574&auto=format&fit=crop"
                        alt="AuraYoga Architecture"
                        className="w-full h-full object-cover transition-transform duration-[4000ms] group-hover:scale-105"
                    />
                    {/* Light Sweep on Preview */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60"></div>
                </motion.div>
            </header>

            {/* Pain Points Section */}
            <section className="py-32 px-10 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-center mb-24 space-y-6"
                    >
                        <div className="text-accent-gold font-bold text-[12px] tracking-[0.2em]">PAIN POINTS</div>
                        <h2 className="text-4xl font-bold text-primary-900">瑜伽教學外的行政惡夢，我們都懂</h2>
                        <p className="text-lg text-primary-900/50 max-w-2xl mx-auto">讓系統幫您自動化瑣碎的對帳與提醒，把時間還給生活與備課。</p>
                    </motion.div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "多頭馬車的預約惡夢", desc: "還在用 Google 表單？每天在 IG 與 LINE 之間來回確認名額、手動核對匯款後五碼？", icon: Users },
                            { title: "缺乏專業的品牌門面", desc: "只有 IG 帳號，沒有一個能完整呈現教學理念、專業資歷與完整課表的專屬網站？", icon: Layout },
                            { title: "學生維護耗時費力", desc: "學生常忘記來上課？不知道誰已經一個月沒來？難以針對熟客推廣你的嚴選商品？", icon: Clock }
                        ].map((pain, i) => (
                            <motion.div key={i} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{delay: i*0.1}} className="bg-white p-10 rounded-3xl border border-primary-900/5 shadow-lg">
                                <div className="w-12 h-12 bg-red-50 text-red-400 rounded-xl flex items-center justify-center mb-6"><pain.icon size={24} /></div>
                                <h3 className="text-xl font-bold text-primary-900 mb-4">{pain.title}</h3>
                                <p className="text-primary-900/60 leading-relaxed">{pain.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section - Staggered Bento */}
            <section id="features" className="py-48 bg-[#FAF8F6] px-10 relative">
                <div className="max-w-7xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-center mb-32 space-y-6"
                    >
                        <div className="text-accent-gold font-bold text-[12px] tracking-[0.2em]">CORE SOLUTIONS</div>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary-900">四大核心功能，完整事業板塊</h2>
                        <p className="text-xl font-light text-primary-900/60">為您省下每月數十小時的行政瑣事，大幅提升課程轉換率。</p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { 
                                icon: Globe, 
                                title: "頂級個人品牌網", 
                                desc: "不再受限於社群平台。放上專業形象與教學理念，內建多種藝廊級版型，讓新生一眼被您的專業吸引。",
                                color: "bg-accent-gold/10 text-accent-gold"
                            },
                            { 
                                icon: Calendar, 
                                title: "零死角預約系統", 
                                desc: "常態課、期課、工作坊輕鬆管理。學生一鍵查看剩餘名額並報名，系統自動計算點數與會籍效期。",
                                color: "bg-primary-900/5 text-primary-900"
                            },
                            { 
                                icon: Target, 
                                title: "深度 LINE CRM", 
                                desc: "課前 24 小時自動發送提醒。老師可在後台一鍵群發訊息給「30天未到課」學員，提升續報率。",
                                color: "bg-accent-gold/10 text-accent-gold"
                            },
                            { 
                                icon: ShieldCheck, 
                                title: "老師嚴選商城", 
                                desc: "把好物推薦變現。從瑜伽墊到服飾，建立專屬微商場，學員預約課程時可順手帶一件您推薦的輔具。",
                                color: "bg-primary-900/5 text-primary-900"
                            }
                        ].map((feature, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: idx * 0.1 }}
                                className="bg-white/80 backdrop-blur-2xl p-10 rounded-[2.5rem] shadow-xl border border-primary-900/5 hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-gold/5 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-8 transition-transform duration-700 group-hover:scale-110`}>
                                    <feature.icon size={28} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-xl font-bold text-primary-900 mb-4">{feature.title}</h3>
                                <p className="text-base font-light text-primary-900/60 leading-relaxed">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing & CTA Section */}
            <section className="py-32 px-10 relative overflow-hidden bg-white">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="max-w-5xl mx-auto bg-primary-900 rounded-[4rem] p-16 md:p-24 text-white text-center relative overflow-hidden group shadow-2xl"
                >
                    <div className="absolute top-0 right-0 p-20 opacity-5 rotate-12 scale-150 animate-enso-breathe"><Sparkles size={300} /></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                    
                    <div className="text-accent-gold font-bold text-[12px] tracking-[0.2em] mb-6 relative z-10">PRICING</div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 relative z-10 leading-tight">
                        比聘請行政助理更划算的選擇
                    </h2>
                    
                    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 max-w-lg mx-auto mb-12 relative z-10 border border-white/20">
                        <h3 className="text-2xl font-bold text-accent-gold mb-2">Professional Pro 專業版</h3>
                        <div className="flex justify-center items-end gap-2 mb-6">
                            <span className="text-5xl font-bold">NT$ 880</span>
                            <span className="text-white/60 mb-2">/ 月</span>
                        </div>
                        <ul className="text-left space-y-4 text-white/80 mb-8">
                            <li className="flex items-center gap-3"><ShieldCheck size={20} className="text-accent-gold" /> 完整個人品牌網頁與 AI 生成</li>
                            <li className="flex items-center gap-3"><ShieldCheck size={20} className="text-accent-gold" /> LINE Pay 金流一鍵對接</li>
                            <li className="flex items-center gap-3"><ShieldCheck size={20} className="text-accent-gold" /> 無上限學員名單管理</li>
                            <li className="flex items-center gap-3"><ShieldCheck size={20} className="text-accent-gold" /> 嚴選商城功能與訂單管理</li>
                        </ul>
                    </div>

                    <p className="mb-12 text-primary-100/80 text-xl font-light relative z-10 max-w-2xl mx-auto">
                        每個月不到一堂私教課的費用，換來每天多出 2 小時的備課與休息時間。
                    </p>
                    <Link to="/portal/builder" className="bg-accent-gold text-white px-16 py-6 rounded-2xl font-bold text-[16px] tracking-[0.1em] hover:bg-white hover:text-primary-900 transition-all duration-700 inline-block relative z-10 shadow-2xl">
                        免費體驗 14 天
                    </Link>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="py-24 px-10 border-t border-accent-gold/10 text-center relative">
                <div className="absolute inset-0 bg-primary-900/5 -z-10"></div>
                <div className="max-w-7xl mx-auto space-y-12">
                    <div className="flex items-center justify-center gap-4 group">
                        <div className="w-8 h-8 bg-primary-900 rounded-xl flex items-center justify-center text-accent-gold">
                            <Sparkles size={14} />
                        </div>
                        <span className="font-cinzel font-bold text-lg tracking-[0.2em] uppercase">AuraYoga<span className="text-accent-gold">.</span></span>
                    </div>
                    <p className="text-[12px] text-primary-900/40 tracking-widest font-medium">© 2026 AuraYoga. 專為瑜伽老師打造的數位工作室。</p>
                </div>
            </footer>
        </div>
    );
};

export default PortalHome;
