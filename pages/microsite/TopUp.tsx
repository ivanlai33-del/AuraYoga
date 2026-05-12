
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CreditCard, Gift, Star, CheckCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';

const TopUp: React.FC = () => {
    const navigate = useNavigate();
    const { user, updateCredits } = useAuth();
    const { notify } = useNotification();
    const [selectedPackage, setSelectedPackage] = useState<string | null>('medium');
    const [isProcessing, setIsProcessing] = useState(false);

    const packages = [
        {
            id: 'small',
            points: 500,
            bonus: 0,
            price: 500,
            name: 'Essential Spark',
            desc: 'A single session of mindfulness',
            icon: <Star size={20} strokeWidth={1.5} />
        },
        {
            id: 'medium',
            points: 3000,
            bonus: 100,
            price: 3000,
            name: 'Flow Devotion',
            desc: 'Regular practice for sustained growth',
            icon: <Star size={20} strokeWidth={1.5} />,
            popular: true
        },
        {
            id: 'large',
            points: 10000,
            bonus: 500,
            price: 10000,
            name: 'Infinite Sanctuary',
            desc: 'Deep commitment to the inner journey',
            icon: <Gift size={20} strokeWidth={1.5} />
        }
    ];

    const handlePurchase = () => {
        if (!selectedPackage) return;
        setIsProcessing(true);
        const pkg = packages.find(p => p.id === selectedPackage)!;

        setTimeout(() => {
            const totalPoints = pkg.points + pkg.bonus;
            updateCredits(totalPoints, `Credits: ${pkg.name}`);
            setIsProcessing(false);
            notify('success', `Balance Updated: ${totalPoints} pts received`);
            navigate('/profile');
        }, 1500);
    };

    if (!user) {
        navigate('/login');
        return null;
    }

    const currentPkg = packages.find(p => p.id === selectedPackage);

    return (
        <div className="max-w-2xl mx-auto px-8 py-20 pb-32 animate-fade-in">
            <button
                onClick={() => navigate('/profile')}
                className="flex items-center gap-4 text-primary-900/40 hover:text-primary-900 mb-12 transition-all group"
            >
                <div className="w-10 h-10 rounded-full border border-accent-gold/10 flex items-center justify-center group-hover:border-primary-900">
                    <ChevronLeft size={16} strokeWidth={1.5} className="group-hover:-translate-x-1 transition-transform" />
                </div>
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase">Account Profile</span>
            </button>

            <div className="text-center mb-16 space-y-4">
                <div className="text-accent-gold font-bold text-[10px] tracking-[0.5em] uppercase">Investment Balance</div>
                <h1 className="text-4xl font-cinzel font-bold text-primary-900 uppercase tracking-tight">Sanctuary Credits</h1>
                <div className="flex flex-col items-center pt-8 border-t border-accent-gold/10 max-w-xs mx-auto">
                    <span className="text-5xl font-cinzel font-bold text-primary-900 tracking-tighter">{user.credits?.toLocaleString()}</span>
                    <span className="text-[10px] font-bold tracking-[0.3em] text-primary-900/20 uppercase mt-2">Available Points</span>
                </div>
            </div>

            <div className="space-y-6 mb-12">
                {packages.map(pkg => (
                    <div
                        key={pkg.id}
                        onClick={() => setSelectedPackage(pkg.id)}
                        className={`relative p-8 rounded-[2.5rem] border transition-all duration-700 flex items-center gap-8 cursor-pointer group ${selectedPackage === pkg.id ? 'bg-primary-900 text-white border-primary-900 shadow-2xl scale-[1.02]' : 'bg-white/50 border-accent-gold/10 text-primary-900/40 hover:border-primary-900'}`}
                    >
                        {pkg.popular && (
                            <div className="absolute -top-3 -right-3 bg-accent-gold text-white text-[8px] font-bold px-4 py-1.5 rounded-full tracking-widest uppercase shadow-xl z-10 animate-pulse">
                                Preferred
                            </div>
                        )}
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-700 ${selectedPackage === pkg.id ? 'bg-white text-primary-900 shadow-xl' : 'bg-primary-900/5 text-accent-gold group-hover:bg-primary-900 group-hover:text-white'}`}>
                            {pkg.icon}
                        </div>
                        <div className="flex-1 space-y-1">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-cinzel font-bold uppercase tracking-widest leading-tight">{pkg.name}</h3>
                                <span className="font-cinzel font-bold text-xl tracking-tighter">NT$ {pkg.price.toLocaleString()}</span>
                            </div>
                            <p className="text-[10px] tracking-widest uppercase opacity-60 italic">{pkg.desc}</p>
                            <div className="pt-2 text-[10px] font-bold tracking-[0.2em] flex items-center gap-2">
                                <span className={selectedPackage === pkg.id ? 'text-white' : 'text-primary-900'}>{pkg.points.toLocaleString()} PTS</span>
                                {pkg.bonus > 0 && <span className="text-accent-gold">+ {pkg.bonus} GIFTED</span>}
                            </div>
                        </div>
                        <div className={`w-6 h-6 rounded-full border transition-all duration-700 flex items-center justify-center ${selectedPackage === pkg.id ? 'bg-white border-white text-primary-900' : 'border-accent-gold/20 bg-transparent'}`}>
                            {selectedPackage === pkg.id && <CheckCircle size={14} />}
                        </div>
                    </div>
                ))}
            </div>

            {/* Payment Summary Premium Footer */}
            <div className="bg-white/80 backdrop-blur-2xl rounded-[4rem] p-10 shadow-2xl border-silk sticky bottom-8 flex flex-col items-center gap-8 animate-fade-in-up">
                <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] font-bold tracking-[0.5em] text-primary-900/20 uppercase">Total Investment</span>
                    <span className="text-4xl font-cinzel font-bold text-primary-900 tracking-tighter">NT$ {currentPkg?.price.toLocaleString()}</span>
                </div>

                <button
                    onClick={handlePurchase}
                    disabled={isProcessing}
                    className="w-full py-6 rounded-full bg-[#06C755] text-white text-[10px] font-bold tracking-[0.5em] uppercase shadow-2xl shadow-green-500/20 hover:bg-[#05b34c] hover:-translate-y-1 transition-all duration-700 flex items-center justify-center gap-4"
                >
                    {isProcessing ? 'Processing...' : (
                        <>
                            <div className="w-8 h-8 rounded-full bg-white text-[#06C755] flex items-center justify-center text-xs font-bold">L</div>
                            Proceed with LINE Pay
                        </>
                    )}
                </button>

                <div className="flex items-center gap-4 text-[9px] font-bold tracking-[0.3em] text-primary-900/20 uppercase">
                    <ShieldCheck size={14} strokeWidth={1.5} />
                    Secure Sanctuary Transaction
                </div>
            </div>
        </div>
    );
};

export default TopUp;
