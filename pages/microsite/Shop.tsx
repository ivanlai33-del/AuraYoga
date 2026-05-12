
import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SHOP_VARIANTS } from '../../constants';
import { useData } from '../../contexts/DataContext';
import { ArrowRight, ShoppingBag, Sparkles } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { motion } from 'framer-motion';

const Shop: React.FC = () => {
    const { products } = useData();
    const { user } = useAuth();
    const brandName = user?.name || 'AURAYOGA';

    const randomIntro = useMemo(() => {
        const randomIndex = Math.floor(Math.random() * SHOP_VARIANTS.length);
        return SHOP_VARIANTS[randomIndex];
    }, []);

    const publishedProducts = products.filter(p => p.status === 'published');

    return (
        <div className="max-w-7xl mx-auto px-12 py-32 pb-48 relative">
            {/* Header Section */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                className="text-center mb-32 max-w-4xl mx-auto space-y-12"
            >
                <div className="flex flex-col items-center gap-6">
                    <div className="text-accent-gold font-bold text-[11px] tracking-[0.6em] uppercase">CURATED ESSENCE</div>
                    <h1 className="text-6xl font-cinzel font-bold text-primary-900 uppercase tracking-tighter leading-none">
                        {brandName} <span className="text-accent-gold italic font-light">Boutique</span>
                    </h1>
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: 60 }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-[1px] bg-accent-gold/40"
                    ></motion.div>
                </div>
                <p className="text-2xl font-light text-primary-900/40 leading-loose italic max-w-2xl mx-auto">
                    "{randomIntro}"
                </p>
            </motion.div>

            {/* Product Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
                {publishedProducts.map((product, index) => {
                    const showMemberPrice = !!product.memberPrice;
                    const displayPrice = user && showMemberPrice ? product.memberPrice : product.price;

                    return (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <Link
                                to={`/microsite/shop/${product.id}`}
                                className="group flex flex-col h-full bg-transparent transition-all duration-1000"
                            >
                                <div className="relative pt-[135%] bg-white/40 backdrop-blur-2xl rounded-[3.5rem] overflow-hidden border-silk group-hover:border-accent-gold/40 group-hover:shadow-[0_50px_100px_-20px_rgba(75,93,67,0.15)] transition-all duration-1000 group-hover:-translate-y-4">
                                    {/* Light Sweep Effect */}
                                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000 overflow-hidden z-10">
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-light-sweep"></div>
                                    </div>

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        referrerPolicy="no-referrer"
                                        className="absolute inset-0 w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2000ms]"
                                    />
                                    
                                    {/* Overlay Action */}
                                    <div className="absolute inset-0 bg-primary-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 flex items-center justify-center z-20 backdrop-blur-[2px]">
                                        <motion.div 
                                            whileHover={{ scale: 1.1 }}
                                            className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-primary-900 shadow-2xl"
                                        >
                                            <ShoppingBag size={24} strokeWidth={1} />
                                        </motion.div>
                                    </div>

                                    {product.stock <= 0 && (
                                        <div className="absolute inset-0 bg-primary-50/80 flex items-center justify-center backdrop-blur-md z-30">
                                            <span className="text-[10px] font-bold tracking-[0.4em] text-primary-900/30 uppercase border border-primary-900/10 px-8 py-3 rounded-full">Out of Stock</span>
                                        </div>
                                    )}
                                    
                                    {!user && showMemberPrice && (
                                        <div className="absolute top-8 left-8 bg-accent-gold text-white text-[9px] font-bold px-5 py-2 rounded-full tracking-[0.2em] uppercase shadow-2xl z-30 animate-pulse">
                                            Sanctuary Exclusive
                                        </div>
                                    )}
                                </div>

                                <div className="pt-10 px-4 space-y-6 flex flex-col flex-grow text-center relative z-10">
                                    <div className="space-y-3">
                                        <span className="text-[10px] font-bold text-accent-gold uppercase tracking-[0.4em] block">{product.category}</span>
                                        <h3 className="text-2xl font-cinzel font-bold text-primary-900 uppercase group-hover:text-accent-gold transition-colors duration-700 leading-tight tracking-tight">{product.name}</h3>
                                    </div>
                                    
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="text-3xl font-cinzel font-bold text-primary-900 tracking-tighter">
                                            NT$ {displayPrice?.toLocaleString()}
                                        </div>
                                        {user && showMemberPrice && (
                                            <span className="text-[11px] text-primary-900/20 line-through tracking-[0.3em] font-bold">NT$ {product.price?.toLocaleString()}</span>
                                        )}
                                    </div>
                                    
                                    <div className="pt-4 opacity-0 group-hover:opacity-100 transition-all duration-1000 flex items-center justify-center gap-4 text-[10px] font-bold tracking-[0.5em] text-accent-gold uppercase">
                                        Examine Essence <ArrowRight size={16} strokeWidth={1} className="group-hover:translate-x-2 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    );
                })}
            </div>

            {/* Empty State */}
            {publishedProducts.length === 0 && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-40 border-silk border-dashed rounded-[4rem] bg-primary-900/5 flex flex-col items-center gap-8"
                >
                    <Sparkles className="text-accent-gold/20" size={40} strokeWidth={1} />
                    <p className="text-primary-900/20 font-cinzel tracking-[0.4em] uppercase text-sm">The boutique is currently replenishing its spirit.</p>
                </motion.div>
            )}
        </div>
    );
};

export default Shop;
