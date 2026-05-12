
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../CartContext';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';
import { Address, Order } from '../../types';
import { ChevronLeft, Truck, CreditCard, CheckCircle, MapPin, Package, Home, Store, Gift, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Checkout: React.FC = () => {
    const navigate = useNavigate();
    const { cartItems, clearCart } = useCart();
    const { products, addOrder } = useData();
    const { user, isAdmin } = useAuth();
    const { notify } = useNotification();

    const [step, setStep] = useState(1);
    const [shippingMethod, setShippingMethod] = useState<'home_delivery' | 'store_pickup'>('home_delivery');
    const [address, setAddress] = useState<Address>({
        recipient: user?.name || '',
        phone: '',
        city: '',
        district: '',
        detail: ''
    });

    const validItems = cartItems
        .map(item => {
            const product = products.find(p => p.id === item.productId);
            return product ? { ...product, quantity: item.quantity, variant: item.variant } : null;
        })
        .filter(item => item !== null);

    const subtotal = validItems.reduce((acc, item) => acc + (item!.price * item!.quantity), 0);
    const shippingCost = shippingMethod === 'store_pickup' ? 0 : (subtotal >= 2000 ? 0 : 100);
    const totalAmount = subtotal + shippingCost;

    if (cartItems.length === 0 && step !== 3) {
        navigate('/microsite/shop');
        return null;
    }

    const handleCreateOrder = () => {
        const newOrder: Order = {
            id: `ORD-${Date.now().toString().substr(-6)}`,
            userId: user?.id || 'guest',
            items: validItems.map(item => ({
                productId: item!.id,
                productName: item!.name,
                quantity: item!.quantity,
                price: item!.price,
                variant: item!.variant,
                image: item!.image
            })),
            totalAmount,
            status: 'paid',
            paymentMethod: 'line_pay',
            shippingMethod,
            shippingAddress: address,
            createdAt: new Date().toISOString()
        };

        addOrder(newOrder);
        clearCart();
        setStep(3);
        notify('success', 'Your essence order has been confirmed.');
    };

    const steps = [
        { id: 1, label: 'LINEAGE', icon: Truck },
        { id: 2, label: 'UNITY', icon: CreditCard },
        { id: 3, label: 'ASCEND', icon: CheckCircle },
    ];

    return (
        <div className="max-w-7xl mx-auto px-12 py-20 pb-48 relative">
            {/* Header with Step Indicator */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-12 mb-24"
            >
                <div className="text-center space-y-6">
                    <div className="text-accent-gold font-bold text-[11px] tracking-[0.6em] uppercase">PILGRIMAGE TO CHECKOUT</div>
                    <h1 className="text-5xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter">Finalize Selection</h1>
                </div>

                <div className="flex items-center gap-20 border-b border-accent-gold/10 pb-12 w-full max-w-2xl justify-center relative">
                    {steps.map((s) => (
                        <div key={s.id} className="relative group">
                            <div className={`flex flex-col items-center gap-4 transition-all duration-1000 ${step >= s.id ? 'text-primary-900' : 'text-primary-900/10'}`}>
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center border-silk transition-all duration-1000 ${step === s.id ? 'bg-primary-900 text-white border-primary-900 shadow-2xl scale-110' : ''}`}>
                                    <s.icon size={20} strokeWidth={1} />
                                </div>
                                <span className="text-[10px] font-bold tracking-[0.4em] uppercase">{s.label}</span>
                            </div>
                            {step > s.id && (
                                <div className="absolute -right-14 top-7 w-8 h-[1px] bg-accent-gold/40"></div>
                            )}
                        </div>
                    ))}
                </div>
            </motion.div>

            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div 
                        key="step1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="grid lg:grid-cols-12 gap-24 items-start"
                    >
                        <div className="lg:col-span-7 space-y-16">
                            <div className="space-y-8">
                                <h3 className="text-[11px] font-bold tracking-[0.5em] text-primary-900/30 uppercase ml-4">Delivery Philosophy</h3>
                                <div className="grid grid-cols-2 gap-8">
                                    <button
                                        onClick={() => setShippingMethod('home_delivery')}
                                        className={`p-10 rounded-[3rem] border-silk flex flex-col items-center gap-6 transition-all duration-700 group relative overflow-hidden ${shippingMethod === 'home_delivery' ? 'bg-white shadow-2xl border-accent-gold/40' : 'bg-primary-900/5 opacity-50'}`}
                                    >
                                        <Home size={32} strokeWidth={1} className={shippingMethod === 'home_delivery' ? 'text-accent-gold' : ''} />
                                        <div className="text-center">
                                            <div className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1">To Your Sanctuary</div>
                                            <div className="text-[9px] text-primary-900/40 uppercase tracking-[0.2em]">Home Delivery</div>
                                        </div>
                                        {shippingMethod === 'home_delivery' && <div className="absolute inset-0 bg-accent-gold/5 animate-light-sweep"></div>}
                                    </button>
                                    <button
                                        onClick={() => setShippingMethod('store_pickup')}
                                        className={`p-10 rounded-[3rem] border-silk flex flex-col items-center gap-6 transition-all duration-700 group relative overflow-hidden ${shippingMethod === 'store_pickup' ? 'bg-white shadow-2xl border-accent-gold/40' : 'bg-primary-900/5 opacity-50'}`}
                                    >
                                        <Store size={32} strokeWidth={1} className={shippingMethod === 'store_pickup' ? 'text-accent-gold' : ''} />
                                        <div className="text-center">
                                            <div className="text-[10px] font-bold tracking-[0.3em] uppercase mb-1">In-Person Ritual</div>
                                            <div className="text-[9px] text-primary-900/40 uppercase tracking-[0.2em]">Store Pickup</div>
                                        </div>
                                        {shippingMethod === 'store_pickup' && <div className="absolute inset-0 bg-accent-gold/5 animate-light-sweep"></div>}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-10 bg-white/40 backdrop-blur-2xl p-12 rounded-[4rem] border-silk shadow-2xl">
                                <h3 className="text-[11px] font-bold tracking-[0.5em] text-primary-900 uppercase">Shipping Identity</h3>
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <label className="text-[9px] font-bold tracking-widest text-primary-900/40 uppercase ml-4">Recipient Name</label>
                                        <input
                                            type="text"
                                            value={address.recipient}
                                            onChange={(e) => setAddress({ ...address, recipient: e.target.value })}
                                            className="w-full bg-primary-900/5 border border-accent-gold/10 rounded-2xl px-6 py-4 font-cinzel text-sm focus:bg-white transition-all outline-none"
                                            placeholder="Full Name"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[9px] font-bold tracking-widest text-primary-900/40 uppercase ml-4">Contact Signal</label>
                                        <input
                                            type="text"
                                            value={address.phone}
                                            onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                                            className="w-full bg-primary-900/5 border border-accent-gold/10 rounded-2xl px-6 py-4 font-cinzel text-sm focus:bg-white transition-all outline-none"
                                            placeholder="Phone Number"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <label className="text-[9px] font-bold tracking-widest text-primary-900/40 uppercase ml-4">Province / City</label>
                                        <input
                                            type="text"
                                            value={address.city}
                                            onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                            className="w-full bg-primary-900/5 border border-accent-gold/10 rounded-2xl px-6 py-4 font-cinzel text-sm focus:bg-white transition-all outline-none"
                                            placeholder="City"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[9px] font-bold tracking-widest text-primary-900/40 uppercase ml-4">District</label>
                                        <input
                                            type="text"
                                            value={address.district}
                                            onChange={(e) => setAddress({ ...address, district: e.target.value })}
                                            className="w-full bg-primary-900/5 border border-accent-gold/10 rounded-2xl px-6 py-4 font-cinzel text-sm focus:bg-white transition-all outline-none"
                                            placeholder="District"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[9px] font-bold tracking-widest text-primary-900/40 uppercase ml-4">Detailed Path (Address)</label>
                                    <input
                                        type="text"
                                        value={address.detail}
                                        onChange={(e) => setAddress({ ...address, detail: e.target.value })}
                                        className="w-full bg-primary-900/5 border border-accent-gold/10 rounded-2xl px-6 py-4 font-cinzel text-sm focus:bg-white transition-all outline-none"
                                        placeholder="Full Address"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Order Preview Sidebar */}
                        <div className="lg:col-span-5 space-y-12">
                            <div className="bg-primary-900 text-white rounded-[4rem] p-12 shadow-2xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="relative z-10 space-y-10">
                                    <h3 className="text-3xl font-cinzel font-bold border-b border-white/10 pb-8 uppercase tracking-widest">Selected Flow</h3>
                                    <div className="space-y-6 max-h-80 overflow-y-auto scrollbar-hide">
                                        {validItems.map((item, idx) => (
                                            <div key={idx} className="flex gap-6 items-center">
                                                <img src={item!.image} className="w-16 h-20 rounded-2xl object-cover grayscale opacity-50" />
                                                <div className="flex-1 min-w-0">
                                                    <div className="text-[11px] font-cinzel font-bold uppercase truncate">{item!.name}</div>
                                                    <div className="text-[9px] text-white/40 uppercase tracking-widest">Qty: {item!.quantity}</div>
                                                </div>
                                                <div className="text-sm font-cinzel">NT$ {(item!.price * item!.quantity).toLocaleString()}</div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-6 pt-8 border-t border-white/10">
                                        <div className="flex justify-between text-[11px] text-white/40 uppercase tracking-widest">
                                            <span>Subtotal</span>
                                            <span className="text-white">NT$ {subtotal.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-[11px] text-white/40 uppercase tracking-widest">
                                            <span>Pilgrimage Fee</span>
                                            <span className="text-white">NT$ {shippingCost.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between items-end pt-4">
                                            <span className="text-[11px] font-bold text-accent-gold uppercase tracking-[0.4em]">Unity Total</span>
                                            <span className="text-4xl font-cinzel font-bold">NT$ {totalAmount.toLocaleString()}</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setStep(2)}
                                        className="w-full py-6 bg-white text-primary-900 rounded-full text-[11px] font-bold tracking-[0.5em] uppercase hover:bg-accent-gold hover:text-white transition-all duration-700 shadow-2xl flex items-center justify-center gap-4"
                                    >
                                        Proceed to Unity <ChevronRight size={18} strokeWidth={1} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div 
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="max-w-2xl mx-auto"
                    >
                        <div className="bg-white/40 backdrop-blur-3xl rounded-[4rem] p-16 border-silk shadow-2xl text-center space-y-16 group relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-gold/5 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            
                            <div className="space-y-8">
                                <div className="w-24 h-24 bg-primary-900/5 rounded-full flex items-center justify-center text-accent-gold mx-auto shadow-inner relative">
                                    <CreditCard size={32} strokeWidth={1} />
                                    <div className="absolute inset-0 border border-accent-gold/20 rounded-full animate-enso-breathe"></div>
                                </div>
                                <h3 className="text-4xl font-cinzel font-bold text-primary-900 uppercase tracking-widest">Unity Payment</h3>
                                <p className="text-xl font-light text-primary-900/40 italic">Authorize the exchange of energy to finalize your curation.</p>
                            </div>

                            <div className="space-y-8">
                                <button
                                    onClick={handleCreateOrder}
                                    className="w-full py-7 bg-[#00B900] text-white rounded-full text-[11px] font-bold tracking-[0.6em] uppercase flex items-center justify-center gap-6 shadow-2xl hover:brightness-110 transition-all duration-700"
                                >
                                    Authorize LINE PAY
                                </button>
                                <button
                                    onClick={() => setStep(1)}
                                    className="text-[10px] font-bold text-primary-900/30 uppercase tracking-[0.5em] hover:text-primary-900 transition-colors"
                                >
                                    Revisit Shipping Identity
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div 
                        key="step3"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-2xl mx-auto text-center space-y-16 py-20"
                    >
                        <div className="w-32 h-32 bg-primary-900 rounded-[2.5rem] flex items-center justify-center text-accent-gold mx-auto shadow-2xl relative">
                            <CheckCircle size={48} strokeWidth={1} />
                            <div className="absolute inset-0 bg-accent-gold/20 rounded-[2.5rem] blur-2xl animate-pulse -z-10"></div>
                        </div>
                        <div className="space-y-8">
                            <h2 className="text-6xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter">Ascension Complete</h2>
                            <p className="text-2xl font-light text-primary-900/40 italic max-w-lg mx-auto">Your curation has been woven into our sanctuary. Prepare to receive your essence.</p>
                        </div>
                        <div className="flex flex-col gap-6 items-center">
                            <button
                                onClick={() => navigate('/profile')}
                                className="px-16 py-6 bg-primary-900 text-white rounded-full text-[11px] font-bold tracking-[0.6em] uppercase shadow-2xl hover:bg-accent-gold transition-all duration-700"
                            >
                                View Order History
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

export default Checkout;
