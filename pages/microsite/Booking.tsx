
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CLASS_TYPES } from '../../constants';
import { CheckCircle, AlertCircle, Smartphone, ChevronLeft, Calendar, Clock, User, Sparkles, Gift } from 'lucide-react';
import { useNotification } from '../../contexts/NotificationContext';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { motion, AnimatePresence } from 'framer-motion';

const Booking: React.FC = () => {
    const { sessionId } = useParams();
    const navigate = useNavigate();
    const { notify } = useNotification();
    const { user, isAdmin, updateCredits, addBooking } = useAuth();
    const { schedule, updateClassAttendees } = useData();

    const [step, setStep] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);

    // Form State
    const [name, setName] = useState(user?.name || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [isNewStudent, setIsNewStudent] = useState(true);

    const session = schedule.find(s => s.id === sessionId);
    const classInfo = session ? CLASS_TYPES.find(c => c.id === session.classTypeId) : null;

    useEffect(() => {
        if (!session || !classInfo) {
            navigate('/microsite/classes');
        }
    }, [session, classInfo, navigate]);

    if (!session || !classInfo) return null;

    const originalPrice = 800;
    const finalPrice = isNewStudent ? originalPrice / 2 : originalPrice;

    const handlePayment = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setStep(3);
            if (!isNewStudent) updateCredits(-1, `Reserve: ${classInfo.name}`);
            addBooking(session.id);
            if (user) updateClassAttendees(session.id, user.id, 'booked' as any);
            notify('line', `AuraYoga: Booking Success! ${session.date} ${session.time} - ${classInfo.name}`);
        }, 2000);
    };

    return (
        <div className="max-w-4xl mx-auto px-12 py-20 pb-48 relative">
            {/* Header */}
            <AnimatePresence>
                {step < 3 && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex items-center justify-between mb-20"
                    >
                        <button 
                            onClick={() => step === 1 ? navigate('/microsite/classes') : setStep(1)} 
                            className="w-14 h-14 rounded-full border border-accent-gold/20 flex items-center justify-center text-primary-900/30 hover:text-primary-900 hover:border-primary-900 transition-all duration-700 group"
                        >
                            <ChevronLeft size={22} strokeWidth={1} className="group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <div className="text-center">
                            <div className="text-accent-gold font-bold text-[11px] tracking-[0.6em] mb-2 uppercase">RESERVATION FLOW</div>
                            <h1 className="text-4xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter">
                                {step === 1 ? 'Ritual Details' : 'Final Devotion'}
                            </h1>
                        </div>
                        <div className="w-14"></div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div 
                        key="step1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-16"
                    >
                        {/* Class Summary Card */}
                        <div className="bg-white/60 backdrop-blur-3xl rounded-[4rem] p-12 border-silk shadow-2xl flex flex-col md:flex-row gap-12 items-center group relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                            <div className="w-40 h-40 rounded-[3rem] overflow-hidden border border-accent-gold/10 shrink-0 shadow-xl group-hover:scale-105 transition-transform duration-1000">
                                <img src={session.image || classInfo.image} alt={classInfo.name} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000" />
                            </div>
                            <div className="flex-1 text-center md:text-left space-y-6 relative z-10">
                                <div className="text-accent-gold font-bold text-[11px] tracking-[0.4em] uppercase">SELECTED PRACTICE</div>
                                <h3 className="text-4xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter leading-none group-hover:text-accent-gold transition-colors duration-700">{classInfo.name}</h3>
                                <div className="flex flex-wrap justify-center md:justify-start gap-10 text-[10px] font-bold tracking-[0.3em] text-primary-900/30 uppercase italic">
                                    <span className="flex items-center gap-3"><Calendar size={18} strokeWidth={1} className="text-accent-gold" /> {new Date(session.date).toLocaleDateString()}</span>
                                    <span className="flex items-center gap-3"><Clock size={18} strokeWidth={1} className="text-accent-gold" /> {session.time}</span>
                                    <span className="flex items-center gap-3 text-accent-gold"><User size={18} strokeWidth={1} /> {session.instructor}</span>
                                </div>
                            </div>
                        </div>

                        <form className="space-y-12 bg-white/40 backdrop-blur-2xl p-12 rounded-[4rem] border-silk shadow-2xl" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                            <div className="grid md:grid-cols-2 gap-12">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-bold tracking-[0.4em] text-primary-900/30 uppercase ml-4">Full Identity</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                        className="w-full bg-primary-900/5 border border-accent-gold/10 rounded-2xl px-8 py-5 font-cinzel font-bold text-primary-900 focus:bg-white focus:border-accent-gold outline-none transition-all duration-700"
                                        placeholder="Name in Sanctuary"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-bold tracking-[0.4em] text-primary-900/30 uppercase ml-4">Vibrational Signal (Phone)</label>
                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        required
                                        className="w-full bg-primary-900/5 border border-accent-gold/10 rounded-2xl px-8 py-5 font-cinzel font-bold text-primary-900 focus:bg-white focus:border-accent-gold outline-none transition-all duration-700"
                                        placeholder="Phone Number"
                                    />
                                </div>
                            </div>

                            <div className="space-y-8 pt-8 border-t border-accent-gold/5">
                                <h4 className="text-[10px] font-bold tracking-[0.5em] text-primary-900/40 uppercase text-center">Sanctuary Experience</h4>
                                <div className="grid grid-cols-2 gap-8">
                                    <button
                                        type="button"
                                        onClick={() => setIsNewStudent(true)}
                                        className={`p-8 rounded-[2.5rem] border-silk transition-all duration-700 flex flex-col items-center gap-4 ${isNewStudent ? 'bg-primary-900 text-white shadow-2xl' : 'bg-primary-900/5 opacity-50'}`}
                                    >
                                        <Gift size={24} strokeWidth={1} className={isNewStudent ? 'text-accent-gold' : ''} />
                                        <div className="text-center">
                                            <div className="text-[10px] font-bold tracking-[0.3em] uppercase">First Devotion</div>
                                            <div className="text-[9px] opacity-60 uppercase tracking-widest mt-1">50% Off Experience</div>
                                        </div>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsNewStudent(false)}
                                        className={`p-8 rounded-[2.5rem] border-silk transition-all duration-700 flex flex-col items-center gap-4 ${!isNewStudent ? 'bg-primary-900 text-white shadow-2xl' : 'bg-primary-900/5 opacity-50'}`}
                                    >
                                        <User size={24} strokeWidth={1} className={!isNewStudent ? 'text-accent-gold' : ''} />
                                        <div className="text-center">
                                            <div className="text-[10px] font-bold tracking-[0.3em] uppercase">Returning Student</div>
                                            <div className="text-[9px] opacity-60 uppercase tracking-widest mt-1">1 Energy Credit</div>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-8 bg-primary-900 text-white rounded-full text-[11px] font-bold tracking-[0.6em] uppercase shadow-2xl hover:bg-accent-gold transition-all duration-1000 flex items-center justify-center gap-6 group"
                            >
                                Secure My Space <ArrowRight size={18} strokeWidth={1} className="group-hover:translate-x-2 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div 
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-16 max-w-2xl mx-auto"
                    >
                        <div className="bg-white/40 backdrop-blur-3xl rounded-[4rem] p-16 border-silk shadow-2xl text-center space-y-16 group relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-gold/5 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                            
                            <div className="space-y-8">
                                <div className="w-28 h-28 bg-primary-900/5 rounded-full flex items-center justify-center text-accent-gold mx-auto shadow-inner relative">
                                    <CreditCard size={32} strokeWidth={1} />
                                    <div className="absolute inset-0 border border-accent-gold/20 rounded-full animate-enso-breathe"></div>
                                </div>
                                <h3 className="text-4xl font-cinzel font-bold text-primary-900 uppercase tracking-widest">Ritual Exchange</h3>
                                <p className="text-xl font-light text-primary-900/40 italic">Confirm the flow of energy to secure your position in the sanctuary.</p>
                            </div>

                            <div className="space-y-8 pt-8 border-t border-accent-gold/5">
                                <div className="flex justify-between items-center text-sm font-bold tracking-[0.4em] uppercase text-primary-900/60">
                                    <span>Practice Value</span>
                                    <span className="font-cinzel text-xl text-primary-900">NT$ {originalPrice.toLocaleString()}</span>
                                </div>
                                {isNewStudent && (
                                    <div className="flex justify-between items-center text-[10px] font-bold tracking-[0.4em] uppercase text-green-600">
                                        <span>First Blessing (50% Off)</span>
                                        <span>- NT$ {(originalPrice / 2).toLocaleString()}</span>
                                    </div>
                                )}
                                <div className="h-[1px] bg-accent-gold/10"></div>
                                <div className="flex justify-between items-end">
                                    <span className="text-[11px] font-bold text-accent-gold uppercase tracking-[0.5em]">Unity Balance</span>
                                    <span className="text-5xl font-cinzel font-bold text-primary-900 tracking-tighter">NT$ {finalPrice.toLocaleString()}</span>
                                </div>
                            </div>

                            <button
                                onClick={handlePayment}
                                disabled={isProcessing}
                                className={`w-full py-8 bg-primary-900 text-white rounded-full text-[11px] font-bold tracking-[0.6em] uppercase shadow-2xl transition-all duration-1000 flex items-center justify-center gap-6 relative overflow-hidden ${isProcessing ? 'bg-primary-900/50 cursor-not-allowed' : 'hover:bg-accent-gold'}`}
                            >
                                {isProcessing ? (
                                    <div className="flex items-center gap-4">
                                        <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                        <span>Authorizing...</span>
                                    </div>
                                ) : (
                                    <>Authorize Practice <CheckCircle size={18} strokeWidth={1} /></>
                                )}
                            </button>
                        </div>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div 
                        key="step3"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-2xl mx-auto text-center space-y-16 py-32"
                    >
                        <div className="w-32 h-32 bg-primary-900 rounded-[3rem] flex items-center justify-center text-accent-gold mx-auto shadow-2xl relative">
                            <Sparkles size={48} strokeWidth={1} />
                            <div className="absolute inset-0 bg-accent-gold/20 rounded-[3rem] blur-2xl animate-pulse -z-10"></div>
                        </div>
                        <div className="space-y-8">
                            <h2 className="text-6xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter">Space Secured</h2>
                            <p className="text-2xl font-light text-primary-900/40 italic max-w-lg mx-auto">Your presence is now woven into the tapestry of this practice. We await your arrival.</p>
                        </div>
                        <div className="flex flex-col gap-8 items-center pt-10">
                            <button
                                onClick={() => navigate('/profile')}
                                className="px-20 py-7 bg-primary-900 text-white rounded-full text-[11px] font-bold tracking-[0.6em] uppercase shadow-2xl hover:bg-accent-gold transition-all duration-1000"
                            >
                                View My Schedule
                            </button>
                            <button
                                onClick={() => navigate('/microsite')}
                                className="text-[10px] font-bold text-primary-900/30 uppercase tracking-[0.5em] hover:text-primary-900 transition-colors"
                            >
                                Return to Sanctuary Home
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Booking;
