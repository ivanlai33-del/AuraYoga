
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { CLASS_TYPES } from '../constants';
import { LogOut, Calendar, Star, Clock, MapPin, ChevronRight, User, Package, Settings, Edit2, Save, History, CreditCard, Share2, ShieldCheck, Download, AlertCircle, Trophy, CheckCircle, Sparkles, ChevronLeft, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Profile: React.FC = () => {
    const { user, logout, updateProfile, toggleAutoRenew, upgradePlan } = useAuth();
    const { orders, schedule } = useData();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'points' | 'settings' | 'subscription'>('overview');

    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        phone: '',
        address: '',
        birthday: ''
    });

    if (!user) {
        navigate('/login');
        return null;
    }

    const bookedClasses = user.bookings
        .map(id => schedule.find(s => s.id === id))
        .filter((s): s is typeof schedule[0] => s !== undefined);

    const nextClass = bookedClasses.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
    const userOrders = orders.filter(o => o.userId === user.id);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const startEdit = () => {
        setEditForm({
            phone: user.phone || '',
            address: user.address || '',
            birthday: user.birthday || ''
        });
        setIsEditing(true);
    };

    const saveProfile = () => {
        updateProfile(editForm);
        setIsEditing(false);
    };

    const tabs = [
        { id: 'overview', label: 'Sanctuary Overview', icon: User },
        { id: 'orders', label: 'Curation History', icon: Package },
        { id: 'points', label: 'Energy Points', icon: Trophy },
        { id: 'subscription', label: 'Membership Plan', icon: Star },
        { id: 'settings', label: 'Inner Settings', icon: Settings },
    ];

    return (
        <div className="max-w-7xl mx-auto px-12 py-20 pb-48 relative">
            {/* Header Profile Section with Motion */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/60 backdrop-blur-3xl rounded-[4rem] p-12 shadow-2xl border-silk mb-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden group"
            >
                <div className="absolute top-0 right-0 w-80 h-80 bg-accent-gold/5 rounded-full blur-[100px] -z-0 translate-x-1/2 -translate-y-1/2 animate-silk-flow-1"></div>
                
                {/* Light Sweep Effect */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-light-sweep"></div>
                </div>

                <div className="relative z-10 group/avatar">
                    <motion.div 
                        whileHover={{ scale: 1.05 }}
                        className="w-40 h-40 rounded-[3.5rem] overflow-hidden border-4 border-accent-gold/10 shadow-2xl transition-all duration-1000 group-hover/avatar:border-accent-gold"
                    >
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover grayscale-[0.2] group-hover/avatar:grayscale-0 transition-all duration-1000" />
                    </motion.div>
                    <div className="absolute -bottom-2 -right-2 bg-[#06C755] text-white p-3 rounded-full border-4 border-white shadow-xl animate-enso-breathe">
                        <MessageCircle size={16} fill="currentColor" />
                    </div>
                </div>

                <div className="text-center md:text-left flex-1 space-y-8 z-10">
                    <div className="space-y-2">
                        <div className="text-accent-gold font-bold text-[11px] tracking-[0.6em] mb-2 uppercase">WELCOME TO SANCTUARY</div>
                        <h1 className="text-5xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter leading-none">{user.name}<span className="text-accent-gold">.</span></h1>
                        <p className="text-[11px] font-bold tracking-[0.4em] text-primary-900/30 uppercase italic">{user.email}</p>
                    </div>

                    <div className="flex flex-wrap justify-center md:justify-start gap-6">
                        <motion.div whileHover={{ y: -5 }} className="bg-primary-900 text-white px-8 py-5 rounded-[2rem] border border-accent-gold/10 shadow-2xl">
                            <span className="text-[10px] text-accent-gold block font-bold uppercase tracking-[0.4em] mb-2">ENERGY CREDITS</span>
                            <span className="text-3xl font-cinzel font-bold">{user.credits?.toLocaleString()} <span className="text-[10px] opacity-40">PTS</span></span>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="bg-white/80 backdrop-blur-xl px-8 py-5 rounded-[2rem] border border-accent-gold/10 shadow-lg">
                            <span className="text-[10px] text-primary-900/40 block font-bold uppercase tracking-[0.4em] mb-2">SACRED PLAN</span>
                            <span className="text-xl font-cinzel font-bold text-primary-900 uppercase tracking-widest">{user.activePlan === 'teacher_pro' ? 'PRO' : (user.activePlan || 'Basic')}</span>
                        </motion.div>
                    </div>

                    {(user.activePlan === 'teacher_pro' || user.isAdmin) && (
                        <Link to="/admin" className="inline-flex items-center gap-6 bg-accent-gold text-white px-10 py-4 rounded-full text-[10px] font-bold tracking-[0.5em] uppercase shadow-2xl hover:bg-primary-900 transition-all duration-1000 group/btn">
                            <Sparkles size={18} className="text-white animate-pulse" strokeWidth={1} />
                            Sanctuary Management
                            <ChevronRight size={16} strokeWidth={1} className="group-hover/btn:translate-x-2 transition-transform" />
                        </Link>
                    )}
                </div>

                <button onClick={handleLogout} className="absolute top-12 right-12 text-primary-900/10 hover:text-red-400 transition-all duration-500 hover:rotate-90" title="Depart Sanctuary">
                    <LogOut size={28} strokeWidth={1} />
                </button>
            </motion.div>

            {/* Navigation Tabs - Editorial Style with Layout Animation */}
            <div className="flex flex-wrap justify-center gap-8 mb-24 px-4 relative z-10">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`group relative px-10 py-4 rounded-full text-[10px] font-bold tracking-[0.4em] uppercase transition-all duration-1000 overflow-hidden flex items-center gap-4 ${activeTab === tab.id ? 'text-white bg-primary-900 shadow-2xl' : 'text-primary-900/30 hover:text-primary-900 hover:bg-white'}`}
                    >
                        <tab.icon size={16} strokeWidth={1} />
                        {tab.label}
                        {activeTab === tab.id && (
                            <motion.div 
                                layoutId="profileTabGlow"
                                className="absolute inset-0 bg-accent-gold/10 blur-xl animate-pulse"
                            />
                        )}
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                    <motion.div 
                        key="overview"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="grid lg:grid-cols-12 gap-12"
                    >
                        {/* Next Practice Card */}
                        <div className="lg:col-span-8">
                            <div className="bg-white/60 backdrop-blur-3xl rounded-[4rem] p-16 shadow-2xl border-silk h-full group relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                
                                <div className="flex justify-between items-center mb-16">
                                    <h3 className="text-3xl font-cinzel font-bold text-primary-900 uppercase tracking-widest">Upcoming Ritual</h3>
                                    <Link to="/microsite/classes" className="text-[10px] font-bold tracking-[0.4em] text-accent-gold hover:text-primary-900 transition-all uppercase flex items-center gap-4">
                                        Full Schedule <ChevronRight size={16} strokeWidth={1} />
                                    </Link>
                                </div>

                                {nextClass ? (
                                    <div className="flex flex-col md:flex-row gap-12 items-center">
                                        <div className="w-56 h-72 rounded-[3.5rem] overflow-hidden border border-accent-gold/10 shadow-2xl group-hover:scale-105 transition-transform duration-1000">
                                            <img src={nextClass.image} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-[2000ms]" />
                                        </div>
                                        <div className="flex-1 space-y-10">
                                            <div>
                                                <span className="text-accent-gold font-bold text-[11px] tracking-[0.5em] uppercase block mb-4">CONFIRMED PRACTICE</span>
                                                <h4 className="text-5xl font-cinzel font-bold text-primary-900 uppercase leading-none tracking-tight group-hover:text-accent-gold transition-colors duration-700">{CLASS_TYPES.find(c => c.id === nextClass.classTypeId)?.name}</h4>
                                            </div>
                                            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-accent-gold/5">
                                                <div className="flex items-center gap-6">
                                                    <Calendar className="text-accent-gold" size={24} strokeWidth={1} />
                                                    <div className="space-y-1">
                                                        <div className="text-[9px] text-primary-900/30 font-bold uppercase tracking-widest">DATE</div>
                                                        <div className="text-xl font-cinzel font-bold text-primary-900">{new Date(nextClass.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-6">
                                                    <Clock className="text-accent-gold" size={24} strokeWidth={1} />
                                                    <div className="space-y-1">
                                                        <div className="text-[9px] text-primary-900/30 font-bold uppercase tracking-widest">TIME</div>
                                                        <div className="text-xl font-cinzel font-bold text-primary-900">{nextClass.time}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-24 space-y-8 bg-primary-900/5 rounded-[3rem] border border-dashed border-accent-gold/20">
                                        <Sparkles className="text-accent-gold/40" size={40} strokeWidth={1} />
                                        <p className="text-primary-900/30 font-cinzel tracking-[0.4em] uppercase text-sm">The path is currently silent.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Identity Stats Grid */}
                        <div className="lg:col-span-4 space-y-12">
                            <div className="bg-primary-900 text-white rounded-[4rem] p-12 shadow-2xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative z-10 space-y-10">
                                    <h3 className="text-2xl font-cinzel font-bold uppercase tracking-widest border-b border-white/10 pb-6">Student Lineage</h3>
                                    <div className="space-y-8">
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] text-white/40 font-bold tracking-[0.4em] uppercase">Total Rituals</span>
                                            <span className="text-3xl font-cinzel font-bold text-accent-gold">{user.bookings.length}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] text-white/40 font-bold tracking-[0.4em] uppercase">Energy Points</span>
                                            <span className="text-3xl font-cinzel font-bold text-accent-gold">{user.credits}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] text-white/40 font-bold tracking-[0.4em] uppercase">Success Path</span>
                                            <span className="text-3xl font-cinzel font-bold text-accent-gold">100%</span>
                                        </div>
                                    </div>
                                    <button className="w-full py-5 rounded-full border border-white/20 text-white text-[10px] font-bold tracking-[0.5em] uppercase hover:bg-white hover:text-primary-900 transition-all duration-700 shadow-2xl">
                                        Achievement Wisdom
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'orders' && (
                    <motion.div 
                        key="orders"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-10"
                    >
                        {userOrders.length === 0 ? (
                            <div className="py-48 text-center bg-white/40 backdrop-blur-3xl border-silk rounded-[4rem] flex flex-col items-center gap-8">
                                <Package className="text-primary-900/10" size={48} strokeWidth={1} />
                                <p className="text-primary-900/20 font-cinzel tracking-[0.4em] uppercase text-sm">No curations found in your lineage.</p>
                            </div>
                        ) : (
                            userOrders.map((order, index) => (
                                <motion.div 
                                    key={order.id} 
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, delay: index * 0.1 }}
                                    className="bg-white/60 backdrop-blur-2xl rounded-[3.5rem] p-10 border-silk group relative overflow-hidden hover:shadow-2xl transition-all duration-1000"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
                                        <div className="flex gap-8 items-center">
                                            <div className="w-24 h-24 bg-primary-900/5 rounded-3xl flex items-center justify-center text-accent-gold group-hover:bg-primary-900 group-hover:text-white transition-all duration-1000">
                                                <Package size={28} strokeWidth={1} />
                                            </div>
                                            <div className="space-y-2">
                                                <div className="text-[10px] text-primary-900/30 font-bold uppercase tracking-[0.5em]">{order.id}</div>
                                                <div className="text-2xl font-cinzel font-bold text-primary-900 uppercase tracking-tight">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                                            </div>
                                        </div>
                                        <div className="text-center md:text-right space-y-4">
                                            <div className="text-3xl font-cinzel font-bold text-primary-900 tracking-tighter">NT$ {order.totalAmount.toLocaleString()}</div>
                                            <span className="px-6 py-2 rounded-full bg-green-50 text-green-600 text-[10px] font-bold tracking-widest uppercase border border-green-100 block">Essence confirmed</span>
                                        </div>
                                        <button className="px-10 py-4 rounded-full border border-primary-900 text-primary-900 text-[10px] font-bold tracking-[0.5em] uppercase hover:bg-primary-900 hover:text-white transition-all duration-700">
                                            View Essence Details
                                        </button>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Profile;
