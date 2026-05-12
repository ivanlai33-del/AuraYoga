
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart, CartVariant } from '../CartContext';
import { useData } from '../contexts/DataContext';
import { Product } from '../types';
import { Trash2, ArrowRight, ChevronLeft, ShoppingBag, CreditCard } from 'lucide-react';

const Cart: React.FC = () => {
  const { cartItems, removeFromCart } = useCart();
  const { products } = useData();
  const navigate = useNavigate();

  // Combine cart items with product details from Context
  const validItems = cartItems
    .map(item => {
      const product = products.find(p => p.id === item.productId);
      return product ? { ...product, quantity: item.quantity, variant: item.variant, cartId: item.id } : null;
    })
    .filter((item): item is Product & { quantity: number; variant: CartVariant | undefined; cartId: string } => item !== null);

  const totalPrice = validItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-24 animate-fade-in">
      <div className="flex items-center mb-8">
        <button 
            onClick={() => navigate('/shop')} 
            className="flex items-center text-gray-500 hover:text-primary-900 transition-colors mr-4"
        >
            <ChevronLeft size={24} />
        </button>
        <h1 className="text-3xl font-serif text-primary-900">購物車</h1>
      </div>

      {validItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm">
          <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center text-primary-300 mb-6">
            <ShoppingBag size={40} />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">購物車是空的</h2>
          <p className="text-gray-500 mb-8">看起來您還沒有加入任何商品。</p>
          <button 
            onClick={() => navigate('/shop')}
            className="px-8 py-3 bg-primary-900 text-white rounded-xl font-bold hover:bg-primary-950 transition-all shadow-md hover:scale-105"
          >
            前往選購
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="md:col-span-2 space-y-4">
            {validItems.map((item) => {
               const displayImage = item.designs?.find(d => d.name === item.variant?.style)?.image || item.image;
               
               return (
                <div key={item.cartId} className="flex gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:border-primary-200 transition-colors group">
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                    <img 
                      src={displayImage} 
                      alt={item.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-gray-800 line-clamp-1">{item.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">{item.category}</p>
                      {item.variant && (
                          <div className="flex flex-wrap gap-2 mt-2">
                              <span className="text-[10px] bg-primary-50 text-primary-900 px-2 py-0.5 rounded font-bold">{item.variant.style}</span>
                              <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-bold">{item.variant.size}</span>
                          </div>
                      )}
                    </div>
                    
                    <div className="flex justify-between items-end mt-2">
                      <div className="text-sm font-medium text-gray-600">
                        數量: <span className="font-bold text-primary-900">{item.quantity}</span>
                      </div>
                      <div className="text-lg font-bold text-primary-900">
                        NT$ {item.price * item.quantity}
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.cartId)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all self-start"
                    title="移除商品"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })}
            
            <button 
                onClick={() => navigate('/shop')} 
                className="flex items-center text-sm font-bold text-primary-900 hover:underline mt-4 px-2"
            >
                <ArrowRight size={16} className="rotate-180 mr-1" />
                繼續購物
            </button>
          </div>

          {/* Order Summary */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-[2rem] p-6 shadow-md border border-gray-100 sticky top-24">
              <h2 className="text-lg font-bold text-gray-800 mb-6 pb-4 border-b border-gray-100">訂單摘要</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>小計 ({validItems.reduce((acc, i) => acc + i.quantity, 0)} 件商品)</span>
                  <span>NT$ {totalPrice}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>運費</span>
                  <span className="text-green-600 text-sm font-bold">計算中...</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-8 pt-4 border-t border-gray-100">
                <span className="font-bold text-gray-800 text-lg">總金額</span>
                <span className="font-serif font-bold text-2xl text-primary-900">NT$ {totalPrice}</span>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-primary-900 text-white rounded-xl font-bold shadow-lg hover:bg-primary-950 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 mb-3"
              >
                <CreditCard size={20} />
                <span>前往結帳</span>
              </button>
              
              <p className="text-[10px] text-center text-gray-400 leading-tight">
                結帳步驟：配送資訊 &gt; 選擇付款 &gt; 完成訂單
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
