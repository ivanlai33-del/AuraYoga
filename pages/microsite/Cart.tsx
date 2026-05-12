
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart, CartVariant } from '../../CartContext';
import { useData } from '../../contexts/DataContext';
import { Product } from '../../types';
import { Trash2, ArrowRight, ChevronLeft, ShoppingBag, CreditCard, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cart: React.FC = () => {
    const { cartItems, removeFromCart } = useCart();
    const { products } = useData();
    const navigate = useNavigate();

    const validItems = cartItems
        .map(item => {
            const product = products.find(p => p.id === item.productId);
            return product ? { ...product, quantity: item.quantity, variant: item.variant, cartId: item.id } : null;
        })
        .filter((item): item is Product & { quantity: number; variant: CartVariant | undefined; cartId: string } => item !== null);

    const totalPrice = validItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div className="max-w-7xl mx-auto px-12 py-24 pb-48 relative">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between mb-24 border-b border-accent-gold/10 pb-16"
            >
                <div className="flex items-center gap-10">
                    <button
                        onClick={() => navigate('/microsite/shop')}
                        className="w-14 h-14 rounded-full border border-accent-gold/20 flex items-center justify-center text-primary-900/30 hover:text-primary-900 hover:border-primary-900 transition-all duration-700 group"
                    >
                        <ChevronLeft size={22} strokeWidth={1} className="group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <div>
                        <div className="text-accent-gold font-bold text-[11px] tracking-[0.6em] mb-2 uppercase">SACRED BAG</div>
                        <h1 className="text-5xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter">Your Curation</h1>
                    </div>
                </div>
            </motion.div>

            <AnimatePresence mode="popLayout">
                {validItems.length === 0 ? (
                    <motion.div 
                        key="empty"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex flex-col items-center justify-center py-48 bg-white/40 backdrop-blur-3xl rounded-[4rem] border-silk shadow-2xl"
                    >
                        <div className="w-28 h-28 bg-primary-900/5 rounded-full flex items-center justify-center text-accent-gold mb-12 shadow-inner relative group">
                            <ShoppingBag size={40} strokeWidth={1} />
                            <div className="absolute inset-0 bg-accent-gold/10 rounded-full animate-enso-breathe"></div>
                        </div>
                        <h2 className="text-3xl font-cinzel font-bold text-primary-900 uppercase tracking-[0.3em] mb-6">The bag is empty</h2>
                        <p className="text-primary-900/30 font-light tracking-[0.2em] mb-16 uppercase text-xs italic">A journey of a thousand practices begins with a single essence.</p>
                        <button
                            onClick={() => navigate('/microsite/shop')}
                            className="px-16 py-6 bg-primary-900 text-white rounded-full text-[11px] font-bold tracking-[0.5em] uppercase shadow-2xl shadow-primary-900/20 hover:bg-accent-gold transition-all duration-1000"
                        >
                            Explore Boutique
                        </button>
                    </motion.div>
                ) : (
                    <div className="grid lg:grid-cols-12 gap-24 items-start">
                        {/* Cart Items List with Staggered Motion */}
                        <div className="lg:col-span-8 space-y-10">
                            <AnimatePresence mode="popLayout">
                                {validItems.map((item, index) => {
                                    const displayImage = item.designs?.find(d => d.name === item.variant?.style)?.image || item.image;

                                    return (
                                        <motion.div 
                                            key={item.cartId} 
                                            layout
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20, scale: 0.95 }}
                                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                            className="flex flex-col md:flex-row gap-12 bg-white/60 backdrop-blur-2xl p-10 rounded-[3.5rem] border-silk hover:border-accent-gold/40 hover:shadow-2xl transition-all duration-1000 group relative overflow-hidden"
                                        >
                                            {/* Light Sweep on Hover */}
                                            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-light-sweep"></div>
                                            </div>

                                            <div className="w-40 h-40 rounded-[2.5rem] overflow-hidden bg-primary-900/5 shrink-0 border border-accent-gold/10 shadow-xl group-hover:scale-105 transition-transform duration-1000">
                                                <img
                                                    src={displayImage}
                                                    alt={item.name}
                                                    referrerPolicy="no-referrer"
                                                    className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-[2000ms]"
                                                />
                                            </div>

                                            <div className="flex-1 flex flex-col justify-center space-y-6 relative z-10">
                                                <div className="space-y-2">
                                                    <span className="text-[10px] font-bold text-accent-gold uppercase tracking-[0.4em]">{item.category}</span>
                                                    <h3 className="text-3xl font-cinzel font-bold text-primary-900 uppercase tracking-tight line-clamp-1 group-hover:text-accent-gold transition-colors duration-700">{item.name}</h3>
                                                    
                                                    {item.variant && (
                                                        <div className="flex flex-wrap gap-4 mt-6">
                                                            <span className="text-[10px] border border-accent-gold/20 text-primary-900/40 px-6 py-1.5 rounded-full uppercase tracking-widest italic">{item.variant.style}</span>
                                                            <span className="text-[10px] bg-primary-900/5 text-primary-900/40 px-6 py-1.5 rounded-full uppercase tracking-widest">{item.variant.size}</span>
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="flex justify-between items-center pt-4 border-t border-accent-gold/5">
                                                    <div className="text-[10px] font-bold tracking-[0.4em] text-primary-900/20 uppercase">
                                                        Quantity: <span className="text-primary-900 ml-2">{item.quantity}</span>
                                                    </div>
                                                    <div className="text-2xl font-cinzel font-bold text-primary-900 tracking-tighter">
                                                        NT$ {(item.price * item.quantity).toLocaleString()}
                                                    </div>
                                                </div>
                                            </div>

                                            <button
                                                onClick={() => removeFromCart(item.cartId)}
                                                className="w-14 h-14 rounded-full flex items-center justify-center text-primary-900/10 hover:text-red-400 hover:bg-red-50/50 hover:border-red-100 border border-transparent transition-all self-center md:self-start relative z-10"
                                                title="Remove from Bag"
                                            >
                                                <Trash2 size={20} strokeWidth={1} />
                                            </button>
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>

                        {/* Order Summary with Motion Card */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="lg:col-span-4 sticky top-32"
                        >
                            <div className="bg-primary-900 text-white rounded-[4rem] p-12 shadow-[0_50px_100px_-20px_rgba(30,41,59,0.3)] relative overflow-hidden group">
                                {/* Light Sweep on Summary Card */}
                                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-light-sweep"></div>
                                </div>

                                <div className="relative z-10 space-y-10">
                                    <h3 className="text-3xl font-cinzel font-bold uppercase tracking-widest border-b border-white/10 pb-8">Bag Summary</h3>
                                    
                                    <div className="space-y-6">
                                        <div className="flex justify-between text-white/50 text-[11px] font-bold tracking-[0.4em] uppercase">
                                            <span>Subtotal</span>
                                            <span className="text-white font-cinzel text-lg">NT$ {totalPrice.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-white/50 text-[11px] font-bold tracking-[0.4em] uppercase">
                                            <span>Essence Delivery</span>
                                            <span className="text-white font-cinzel text-lg">Gratis</span>
                                        </div>
                                        <div className="h-[1px] bg-white/10 pt-6"></div>
                                        <div className="flex justify-between items-end">
                                            <span className="text-[11px] font-bold tracking-[0.6em] uppercase text-accent-gold">Total</span>
                                            <span className="text-5xl font-cinzel font-bold tracking-tighter">NT$ {totalPrice.toLocaleString()}</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => navigate('/microsite/checkout')}
                                        className="w-full py-7 bg-white text-primary-900 rounded-full text-[11px] font-bold tracking-[0.6em] uppercase flex items-center justify-center gap-6 shadow-2xl hover:bg-accent-gold hover:text-white transition-all duration-700 group/btn"
                                    >
                                        <CreditCard size={18} strokeWidth={1} /> Proceed to Unity
                                        <ArrowRight size={18} strokeWidth={1} className="group-hover/btn:translate-x-2 transition-transform" />
                                    </button>

                                    <p className="text-[9px] text-white/30 text-center uppercase tracking-[0.4em] leading-loose italic">
                                        Secure Transmission <br/> via AuraYoga Sanctuary
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Cart;
