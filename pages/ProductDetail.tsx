import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { ChevronLeft, Minus, Plus, ShieldCheck, Truck, ShoppingCart, Check, ArrowRight, Ruler, X, Info, ChevronRight } from 'lucide-react';
import { useCart } from '../CartContext';

const ProductDetail: React.FC = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState<string>('');
  
  const [selectedDesign, setSelectedDesign] = useState<{name: string, image: string} | null>(null);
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
      <div className="min-h-[50vh] flex flex-col items-center justify-center">
        <p className="text-gray-500 mb-4">找不到此商品</p>
        <button onClick={() => navigate('/shop')} className="text-primary-900 font-bold hover:underline">
          返回商店
        </button>
      </div>
    );
  }

  const handleDesignSelect = (design: {name: string, image: string}) => {
      setSelectedDesign(design);
      setSelectedImage(design.image);
      setError('');
  };

  const handleSizeSelect = (size: string) => {
      setSelectedSize(size);
      setError('');
  };

  const handleQuantityChange = (delta: number) => {
    const newQty = quantity + delta;
    if (newQty >= 1) {
      setQuantity(newQty);
    }
  };

  const handleAddToCart = () => {
    if (product.designs && !selectedSize) {
        setError('請選擇尺寸');
        return;
    }

    const variant = product.designs ? {
        style: selectedDesign?.name,
        size: selectedSize
    } : undefined;

    addToCart(product.id, quantity, variant);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const availableSizes = ['XS', 'S', 'M', 'L', 'XL', '2XL'];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 pb-24 animate-fade-in relative">
      <button 
        onClick={() => navigate('/shop')} 
        className="flex items-center text-gray-500 hover:text-primary-900 mb-8 transition-colors group"
      >
        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium ml-1">返回商店</span>
      </button>

      <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
        {/* Left: Product Images Display */}
        <div className="sticky top-24 space-y-4">
          <div className="aspect-square rounded-[2rem] overflow-hidden bg-white shadow-lg border border-gray-100 relative group">
            <img 
              src={selectedImage || product.image} 
              alt={product.name} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {product.designs && (
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-primary-900 text-xs font-bold shadow-sm">
                款式: {selectedDesign?.name}
              </div>
            )}
          </div>
          
          {/* Fallback for Essential Oil or other non-design products */}
          {!product.designs && product.images && product.images.length > 1 && (
             <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
               {product.images.map((img, idx) => (
                 <button 
                   key={idx}
                   onClick={() => setSelectedImage(img)}
                   className={`w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all ${
                     selectedImage === img ? 'border-primary-900 ring-2 ring-primary-100' : 'border-transparent opacity-60'
                   }`}
                 >
                   <img 
                      src={img} 
                      alt={`View ${idx + 1}`} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover" 
                   />
                 </button>
               ))}
             </div>
          )}
        </div>

        {/* Right: Detailed Order Form */}
        <div className="flex flex-col">
          <div className="mb-6">
            <span className="inline-block bg-primary-50 text-primary-600 font-bold px-3 py-1 rounded-full text-[10px] tracking-widest uppercase mb-4">{product.category}</span>
            <h1 className="text-4xl font-serif text-primary-900 mb-2 leading-tight">{product.name}</h1>
            <div className="flex items-baseline gap-2">
               <span className="text-3xl font-bold text-gray-800">NT$ {product.price}</span>
               <span className="text-sm text-gray-400">含稅</span>
            </div>
          </div>
          
          <div className="prose prose-stone text-gray-500 mb-10 text-sm leading-relaxed">
            <p>{product.description}</p>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-primary-900/5 border border-primary-50">
            {/* DESIGN SELECTION BLOCK */}
            {product.designs && (
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-4">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                           <span className="w-2 h-2 rounded-full bg-primary-400"></span>
                           選擇款式
                        </label>
                        <span className="text-xs font-medium text-primary-900 bg-primary-50 px-3 py-1 rounded-lg">
                           {selectedDesign?.name}
                        </span>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                        {product.designs.map((design, idx) => (
                            <button 
                                key={idx}
                                onClick={() => handleDesignSelect(design)}
                                className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all relative group ${
                                    selectedDesign?.name === design.name 
                                    ? 'border-primary-900 scale-105 shadow-md' 
                                    : 'border-transparent bg-gray-50 hover:border-gray-200'
                                }`}
                            >
                                <img 
                                  src={design.image} 
                                  alt={design.name} 
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover" 
                                />
                                {selectedDesign?.name === design.name && (
                                  <div className="absolute inset-0 bg-primary-900/10 flex items-center justify-center">
                                    <Check className="text-primary-900" size={24} />
                                  </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* SIZE SELECTION BLOCK */}
            {product.designs && (
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-4">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                           <span className="w-2 h-2 rounded-full bg-primary-400"></span>
                           選擇尺寸
                        </label>
                        {product.sizeChart && (
                            <button 
                                onClick={() => setShowSizeChart(true)}
                                className="text-xs flex items-center gap-1 text-primary-500 font-bold hover:text-primary-900 transition-colors"
                            >
                                <Ruler size={14} /> 查看尺寸表
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-6 gap-2">
                        {availableSizes.map(size => (
                            <button
                                key={size}
                                onClick={() => handleSizeSelect(size)}
                                className={`h-12 rounded-xl text-sm font-bold transition-all border ${
                                    selectedSize === size
                                    ? 'bg-primary-900 text-white border-primary-900 shadow-lg translate-y-[-2px]'
                                    : 'bg-white text-gray-500 border-gray-100 hover:border-primary-200 hover:bg-primary-50/30'
                                }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* QUANTITY BLOCK */}
            <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-100">
                <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-400"></span>
                    數量
                </label>
                <div className="flex items-center bg-gray-50 rounded-2xl p-1.5 border border-gray-100">
                    <button 
                        onClick={() => handleQuantityChange(-1)}
                        className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-primary-900 hover:bg-white rounded-xl transition-all disabled:opacity-30"
                        disabled={quantity <= 1}
                    >
                        <Minus size={18} />
                    </button>
                    <span className="w-12 text-center font-bold text-xl text-primary-900">{quantity}</span>
                    <button 
                        onClick={() => handleQuantityChange(1)}
                        className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-primary-900 hover:bg-white rounded-xl transition-all"
                    >
                        <Plus size={18} />
                    </button>
                </div>
            </div>

            {/* ORDER SUMMARY PREVIEW */}
            <div className="mb-8 space-y-2">
               <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <span>訂單明細</span>
                  <span>金額</span>
               </div>
               <div className="bg-primary-50/30 rounded-2xl p-4 border border-primary-50">
                  <div className="flex justify-between text-sm mb-1">
                     <span className="text-gray-600">{product.name} × {quantity}</span>
                     <span className="font-bold text-primary-900">NT$ {product.price * quantity}</span>
                  </div>
                  {selectedDesign && (
                    <div className="text-[10px] text-primary-500 font-bold">款式: {selectedDesign.name} {selectedSize ? `| 尺寸: ${selectedSize}` : ''}</div>
                  )}
               </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                className={`w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-3 ${
                  isAdded 
                    ? 'bg-green-600 text-white' 
                    : 'bg-primary-900 text-white hover:bg-primary-950 hover:shadow-2xl hover:-translate-y-1'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check size={24} />
                    <span>已加入購物車</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart size={24} />
                    <span>立即購買</span>
                  </>
                )}
              </button>
              {error && (
                <div className="flex items-center justify-center gap-1.5 text-red-500 text-xs font-bold animate-bounce">
                   <Info size={14} /> {error}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8 px-4">
             <div className="flex flex-col gap-1">
               <div className="flex items-center gap-2 text-primary-900 font-bold text-xs uppercase tracking-wider">
                 <ShieldCheck size={16} className="text-primary-400" />
                 Lanny 嚴選
               </div>
               <span className="text-[10px] text-gray-400">高品質保證，親自實測</span>
             </div>
             <div className="flex flex-col gap-1">
               <div className="flex items-center gap-2 text-primary-900 font-bold text-xs uppercase tracking-wider">
                 <Truck size={16} className="text-primary-400" />
                 免運優惠
               </div>
               <span className="text-[10px] text-gray-400">滿 NT$ 2000 即享免運</span>
             </div>
          </div>
        </div>
      </div>

      {/* Improved Size Chart Modal */}
      {showSizeChart && product.sizeChart && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-primary-900/80 backdrop-blur-md animate-fade-in" onClick={() => setShowSizeChart(false)}>
              <div className="bg-white rounded-[3rem] overflow-hidden max-w-2xl w-full relative shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
                  <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-primary-50/50">
                    <div className="flex items-center gap-2 text-primary-900 font-bold">
                       <Ruler size={20} />
                       尺寸對照表
                    </div>
                    <button onClick={() => setShowSizeChart(false)} className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors shadow-sm">
                        <X size={20} className="text-gray-600" />
                    </button>
                  </div>
                  <div className="p-6 md:p-12">
                    <img src={product.sizeChart} alt="Size Chart" referrerPolicy="no-referrer" className="w-full h-auto rounded-2xl shadow-inner bg-gray-50" />
                    <div className="mt-6 p-4 bg-primary-50 rounded-xl text-xs text-primary-700 leading-relaxed italic">
                      # 平放尺寸丈量，尺寸容許範圍正負 2~2.5cm 皆為正常範圍。
                    </div>
                  </div>
              </div>
          </div>
      )}

      {/* Recommendations */}
      <div className="mt-20 pt-16 border-t border-gray-100">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-serif text-primary-900 mb-2">更多推薦好物</h2>
            <p className="text-sm text-gray-400">老師精選的質感生活配備</p>
          </div>
          <Link to="/shop" className="group flex items-center gap-2 text-sm font-bold text-primary-500 hover:text-primary-900 transition-colors">
            看全部 <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((p) => (
            <Link 
              to={`/shop/${p.id}`} 
              key={p.id} 
              className="group bg-white rounded-3xl p-4 border border-gray-50 hover:border-primary-100 hover:shadow-2xl transition-all duration-500"
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 mb-4 relative">
                 <img 
                   src={p.image} 
                   alt={p.name} 
                   referrerPolicy="no-referrer"
                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                 />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-sm truncate mb-1 group-hover:text-primary-900 transition-colors">{p.name}</h3>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-primary-900 font-bold text-sm">NT$ {p.price}</span>
                  <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center text-primary-900 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;