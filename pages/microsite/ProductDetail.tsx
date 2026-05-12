
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { PRODUCTS } from '../../constants';
import { ChevronLeft, Minus, Plus, ShieldCheck, Truck, ShoppingBag, Check, ArrowRight, Ruler, X, Info, ChevronRight, Sparkles } from 'lucide-react';
import { useCart } from '../../CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const ProductDetail: React.FC = () => {
    const { productId } = useParams();
    const navigate = useNavigate();
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState<string>('');

    const [selectedDesign, setSelectedDesign] = useState<{ name: string, image: string } | null>(null);
    const [selectedSize, setSelectedSize] = useState<string>('');
    const [showSizeChart, setShowSizeChart] = useState(false);
    const [error, setError] = useState('');

    const { addToCart } = useCart();
    const [isAdded, setIsAdded] = useState(false);

    const product = PRODUCTS.find(p => p.id === productId);

    const relatedProducts = useMemo(() => {
        return PRODUCTS.filter(p => p.id !== productId).slice(0, 4);
    }, [productId]);

    useEffect(() => {
        if (product) {
            if (product.designs && product.designs.length > 0) {
                setSelectedDesign(product.designs[0]);
                setSelectedImage(product.designs[0].image);
            } else {
                setSelectedImage(product.image);
            }
        }
        setQuantity(1);
        setIsAdded(false);
        setSelectedSize('');
        setError('');
    }, [product, productId]);

    if (!product) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-12">
                <p className="text-primary-900/20 font-cinzel tracking-[0.5em] uppercase text-sm animate-enso-breathe">Essence not found in this realm</p>
                <button onClick={() => navigate('/microsite/shop')} className="px-12 py-5 rounded-full border border-primary-900 text-primary-900 text-[10px] font-bold tracking-[0.5em] uppercase hover:bg-primary-900 hover:text-white transition-all duration-700">
                    Return to Boutique
                </button>
            </div>
        );
    }

    const handleAddToCart = () => {
        if (product.designs && !selectedSize) {
            setError('Please select a size');
            return;
        }
        const variant = product.designs ? { style: selectedDesign?.name, size: selectedSize } : undefined;
        addToCart(product.id, quantity, variant);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <div className="max-w-7xl mx-auto px-12 py-20 pb-48 relative">
            <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => navigate('/microsite/shop')}
                className="flex items-center gap-6 text-primary-900/30 hover:text-primary-900 mb-20 transition-all group"
            >
                <div className="w-12 h-12 rounded-full border border-accent-gold/10 flex items-center justify-center group-hover:border-accent-gold group-hover:bg-accent-gold group-hover:text-white transition-all duration-700">
                    <ChevronLeft size={18} strokeWidth={1} className="group-hover:-translate-x-1 transition-transform" />
                </div>
                <span className="text-[10px] font-bold tracking-[0.5em] uppercase">Return to Boutique</span>
            </motion.button>

            <div className="grid lg:grid-cols-12 gap-24 items-start mb-48">
                {/* Left: Product Images with Parallax & Motion */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-7 sticky top-32 space-y-12"
                >
                    <div className="aspect-[4/5] rounded-[5rem] overflow-hidden bg-white/40 backdrop-blur-3xl shadow-2xl border-silk relative group transition-all duration-1000 hover:shadow-accent-gold/10">
                        {/* Light Sweep */}
                        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-10">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-light-sweep"></div>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.img
                                key={selectedImage}
                                src={selectedImage || product.image}
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.05 }}
                                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-[3000ms]"
                            />
                        </AnimatePresence>

                        {product.stock <= 0 && (
                            <div className="absolute inset-0 bg-primary-50/80 backdrop-blur-md flex items-center justify-center z-20">
                                <span className="text-[11px] font-bold tracking-[0.5em] text-primary-900/30 uppercase border border-primary-900/10 px-10 py-4 rounded-full">Exhausted</span>
                            </div>
                        )}
                    </div>

                    {/* Thumbnail Selection */}
                    {product.designs && product.designs.length > 1 && (
                        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                            {product.designs.map((design, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        setSelectedDesign(design);
                                        setSelectedImage(design.image);
                                    }}
                                    className={`w-32 h-40 rounded-[2rem] overflow-hidden border-2 transition-all duration-700 flex-shrink-0 group relative ${selectedDesign?.name === design.name ? 'border-accent-gold shadow-2xl scale-105' : 'border-transparent opacity-60 hover:opacity-100'}`}
                                >
                                    <img src={design.image} alt={design.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                    {selectedDesign?.name === design.name && (
                                        <div className="absolute inset-0 bg-accent-gold/10 backdrop-blur-[1px]"></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                </motion.div>

                {/* Right: Product Info with Staggered Entrance */}
                <div className="lg:col-span-5 space-y-16 py-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                    >
                        <div className="flex items-center gap-6 mb-10">
                            <span className="text-accent-gold font-bold text-[11px] tracking-[0.6em] uppercase">{product.category}</span>
                            <div className="w-12 h-[1px] bg-accent-gold/20"></div>
                        </div>
                        <h1 className="text-6xl font-cinzel font-bold text-primary-900 uppercase leading-[0.95] tracking-tighter mb-8">
                            {product.name}<span className="text-accent-gold">.</span>
                        </h1>
                        <div className="flex items-baseline gap-6">
                            <span className="text-5xl font-cinzel font-bold text-primary-900 tracking-tighter">NT$ {product.price?.toLocaleString()}</span>
                            {product.memberPrice && (
                                <span className="text-[11px] font-bold text-accent-gold tracking-[0.3em] uppercase bg-accent-gold/5 px-4 py-1.5 rounded-full border border-accent-gold/10">Member Privilege</span>
                            )}
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5, delay: 0.6 }}
                        className="space-y-10"
                    >
                        <div className="absolute -left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent-gold/30 via-transparent to-transparent"></div>
                        <p className="text-xl font-light leading-[2] text-primary-900/50 italic">{product.description}</p>
                        
                        <div className="grid grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-[10px] font-bold tracking-[0.4em] text-primary-900/30 uppercase">
                                    <ShieldCheck size={16} strokeWidth={1} className="text-accent-gold" /> Craftsmanship
                                </div>
                                <p className="text-[11px] font-bold text-primary-900/60 uppercase tracking-widest">Premium Quality</p>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-[10px] font-bold tracking-[0.4em] text-primary-900/30 uppercase">
                                    <Truck size={16} strokeWidth={1} className="text-accent-gold" /> Pilgrimage
                                </div>
                                <p className="text-[11px] font-bold text-primary-900/60 uppercase tracking-widest">2-4 Essence Days</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Purchase Interface */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 0.9 }}
                        className="space-y-12 bg-white/40 backdrop-blur-3xl p-12 rounded-[4rem] border-silk shadow-2xl relative overflow-hidden group"
                    >
                        {/* Light Sweep on Card */}
                        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-light-sweep"></div>
                        </div>

                        {/* Size Selection if applicable */}
                        {product.designs && (
                            <div className="space-y-8">
                                <div className="flex justify-between items-center">
                                    <label className="text-[11px] font-bold tracking-[0.4em] text-primary-900 uppercase">Select Dimension</label>
                                    <button 
                                        onClick={() => setShowSizeChart(true)}
                                        className="text-[10px] font-bold tracking-[0.4em] text-accent-gold hover:text-primary-900 transition-colors uppercase border-b border-accent-gold/20"
                                    >
                                        Size Wisdom
                                    </button>
                                </div>
                                <div className="grid grid-cols-4 gap-4">
                                    {['S', 'M', 'L', 'XL'].map(size => (
                                        <button
                                            key={size}
                                            onClick={() => { setSelectedSize(size); setError(''); }}
                                            className={`h-16 rounded-2xl font-cinzel font-bold text-sm transition-all duration-700 ${selectedSize === size ? 'bg-primary-900 text-white shadow-2xl' : 'bg-white/50 text-primary-900/40 border border-accent-gold/10 hover:border-accent-gold'}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="space-y-8">
                            <label className="text-[11px] font-bold tracking-[0.4em] text-primary-900 uppercase">Quantity</label>
                            <div className="flex items-center justify-between bg-primary-900/5 rounded-3xl p-3 border border-accent-gold/10">
                                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-14 h-14 rounded-2xl flex items-center justify-center text-primary-900/40 hover:text-primary-900 hover:bg-white transition-all duration-500">
                                    <Minus size={18} strokeWidth={1} />
                                </button>
                                <span className="font-cinzel font-bold text-xl text-primary-900">{quantity}</span>
                                <button onClick={() => setQuantity(q => q + 1)} className="w-14 h-14 rounded-2xl flex items-center justify-center text-primary-900/40 hover:text-primary-900 hover:bg-white transition-all duration-500">
                                    <Plus size={18} strokeWidth={1} />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6 pt-4">
                            {error && <p className="text-[10px] font-bold tracking-widest text-red-400 animate-bounce text-center uppercase">{error}</p>}
                            <button
                                onClick={handleAddToCart}
                                disabled={product.stock <= 0}
                                className={`w-full py-7 rounded-full text-[11px] font-bold tracking-[0.6em] transition-all duration-1000 uppercase flex items-center justify-center gap-4 relative overflow-hidden ${product.stock <= 0
                                    ? 'bg-primary-900/5 text-primary-900/10 cursor-not-allowed'
                                    : isAdded
                                        ? 'bg-green-600 text-white shadow-2xl scale-95'
                                        : 'bg-primary-900 text-white hover:bg-accent-gold shadow-2xl hover:shadow-accent-gold/40'
                                    }`}
                            >
                                <AnimatePresence mode="wait">
                                    {isAdded ? (
                                        <motion.span 
                                            key="added"
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            className="flex items-center gap-4"
                                        >
                                            <Check size={18} /> In Sacred Bag
                                        </motion.span>
                                    ) : (
                                        <motion.span 
                                            key="add"
                                            initial={{ y: -20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            className="flex items-center gap-4"
                                        >
                                            <ShoppingBag size={18} strokeWidth={1} /> Acquire Essence
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Related Products Section */}
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="mt-48 pt-32 border-t border-accent-gold/10"
            >
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 px-4 gap-8">
                    <div>
                        <div className="text-accent-gold font-bold text-[11px] tracking-[0.6em] mb-4 uppercase">COMPLEMENTARY FLOW</div>
                        <h2 className="text-5xl font-cinzel font-bold text-primary-900 leading-none">You May Also Seek</h2>
                    </div>
                    <Link to="/microsite/shop" className="px-10 py-4 rounded-full border border-primary-900/10 text-[10px] font-bold tracking-[0.4em] text-primary-900 flex items-center gap-4 uppercase hover:bg-primary-900 hover:text-white transition-all duration-700 group">
                        Enter Boutique <ChevronRight size={18} strokeWidth={1} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {relatedProducts.map((p, index) => (
                        <motion.div 
                            key={p.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                        >
                            <Link to={`/microsite/shop/${p.id}`} className="group space-y-8 block">
                                <div className="aspect-[3/4] rounded-[3.5rem] overflow-hidden bg-white shadow-xl border-silk relative transition-all duration-1000 group-hover:-translate-y-4 group-hover:shadow-2xl">
                                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-10">
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-light-sweep"></div>
                                    </div>
                                    <img src={p.image} alt={p.name} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-[2000ms]" />
                                </div>
                                <div className="px-4 text-center space-y-3">
                                    <h3 className="text-xl font-cinzel font-bold text-primary-900 uppercase group-hover:text-accent-gold transition-colors duration-700 tracking-tight">{p.name}</h3>
                                    <p className="text-primary-900/40 font-cinzel font-bold text-lg tracking-tighter">NT$ {p.price?.toLocaleString()}</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Size Chart Modal - Premium Style */}
            <AnimatePresence>
                {showSizeChart && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-8">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowSizeChart(false)}
                            className="absolute inset-0 bg-primary-900/60 backdrop-blur-2xl"
                        ></motion.div>
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 40 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 40 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-full max-w-2xl bg-white/95 backdrop-blur-3xl rounded-[4rem] p-16 shadow-2xl border-silk overflow-hidden"
                        >
                            <button onClick={() => setShowSizeChart(false)} className="absolute top-10 right-10 w-12 h-12 rounded-full border border-accent-gold/10 flex items-center justify-center text-primary-900/30 hover:text-primary-900 hover:border-primary-900 transition-all duration-500">
                                <X size={20} strokeWidth={1} />
                            </button>
                            <h3 className="text-4xl font-cinzel font-bold text-primary-900 uppercase mb-10 tracking-widest">Dimension Wisdom</h3>
                            <div className="space-y-8">
                                <div className="grid grid-cols-4 border-b border-accent-gold/10 pb-6 text-[10px] font-bold tracking-[0.4em] text-accent-gold uppercase">
                                    <div>Dimension</div>
                                    <div>Chest (in)</div>
                                    <div>Waist (in)</div>
                                    <div>Length (in)</div>
                                </div>
                                {[
                                    { size: 'S', chest: '34-36', waist: '28-30', length: '27' },
                                    { size: 'M', chest: '38-40', waist: '32-34', length: '28' },
                                    { size: 'L', chest: '42-44', waist: '36-38', length: '29' },
                                    { size: 'XL', chest: '46-48', waist: '40-42', length: '30' }
                                ].map((row, idx) => (
                                    <div key={idx} className="grid grid-cols-4 text-sm font-light text-primary-900/60 font-cinzel">
                                        <div className="font-bold text-primary-900">{row.size}</div>
                                        <div>{row.chest}</div>
                                        <div>{row.waist}</div>
                                        <div>{row.length}</div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-12 flex items-center gap-6 p-8 bg-accent-gold/5 rounded-[2rem] border border-accent-gold/10">
                                <Info size={24} className="text-accent-gold shrink-0" strokeWidth={1} />
                                <p className="text-[11px] font-light leading-relaxed text-primary-900/60 uppercase tracking-widest italic">For the most sacred fit, we recommend choosing one size larger for a flowing editorial silhouette.</p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProductDetail;
