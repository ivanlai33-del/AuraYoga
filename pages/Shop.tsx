import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SHOP_VARIANTS } from '../constants';
import { useData } from '../contexts/DataContext';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Shop: React.FC = () => {
  const { products } = useData();
  const { user } = useAuth();
  const brandName = user?.name || 'Aura Yoga';

  // Randomly select one shop intro from the 5 variants
  const randomIntro = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * SHOP_VARIANTS.length);
    return SHOP_VARIANTS[randomIndex];
  }, []);

  const publishedProducts = products.filter(p => p.status === 'published');

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-serif text-primary-900 mb-4">{brandName} 嚴選</h1>
        <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
          {randomIntro}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {publishedProducts.map((product) => {
          // Member Price Logic
          const showMemberPrice = !!product.memberPrice;
          const displayPrice = user && showMemberPrice ? product.memberPrice : product.price;

          return (
            <Link
              to={`/shop/${product.id}`}
              key={product.id}
              className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative pt-[100%] bg-gray-100 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-full shadow-md text-primary-900 group-hover:bg-primary-900 group-hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                  <ArrowRight size={20} />
                </div>
                {product.stock <= 0 && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center backdrop-blur-sm">
                    <span className="bg-gray-800 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">暫無庫存</span>
                  </div>
                )}
                {/* Member Discount Badge for Non-members */}
                {!user && showMemberPrice && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg z-10">
                    會員價 ${product.memberPrice}
                  </div>
                )}
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs font-bold text-primary-400 uppercase tracking-wider mb-2">{product.category}</span>
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-primary-900 transition-colors">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{product.description}</p>
                <div className="mt-auto flex flex-col items-start gap-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-primary-900">NT$ {displayPrice}</span>
                    {user && showMemberPrice && (
                      <span className="text-xs text-gray-400 line-through">NT$ {product.price}</span>
                    )}
                  </div>
                  {!user && showMemberPrice && (
                    <span className="text-[10px] text-red-500 font-bold">登入後享會員優惠</span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Shop;
