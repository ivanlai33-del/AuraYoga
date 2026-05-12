
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { Address, Order } from '../types';
import { ChevronLeft, Truck, CreditCard, CheckCircle, MapPin, Package, Home, Store, Gift, ChevronRight } from 'lucide-react';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();
  const { products, addOrder } = useData();
  const { user, isAdmin } = useAuth();
  const { notify } = useNotification();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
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
    navigate('/shop');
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
      status: 'paid', // Assuming instant payment for demo
      paymentMethod: 'line_pay',
      shippingMethod,
      shippingAddress: address,
      createdAt: new Date().toISOString()
    };

    addOrder(newOrder);
    clearCart();
    setStep(3);
    notify('success', '訂單建立成功！');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-32 animate-fade-in">
      {/* Steps Indicator */}
      <div className="flex items-center justify-between mb-8 px-8">
        {[
          { id: 1, label: '配送資訊', icon: Truck },
          { id: 2, label: '付款方式', icon: CreditCard },
          { id: 3, label: '完成訂單', icon: CheckCircle },
        ].map((s, idx) => (
          <React.Fragment key={s.id}>
            <div className={`flex flex-col items-center gap-2 ${step >= s.id ? 'text-primary-900' : 'text-gray-300'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${step >= s.id ? 'border-primary-900 bg-primary-50' : 'border-gray-200'}`}>
                <s.icon size={18} />
              </div>
              <span className="text-xs font-bold">{s.label}</span>
            </div>
            {idx < 2 && <div className={`flex-1 h-0.5 mx-4 ${step > idx + 1 ? 'bg-primary-900' : 'bg-gray-200'}`}></div>}
          </React.Fragment>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-6 animate-fade-in">
          <h2 className="text-2xl font-serif text-primary-900">選擇配送方式</h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div
              onClick={() => setShippingMethod('home_delivery')}
              className={`p-6 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-4 ${shippingMethod === 'home_delivery' ? 'border-primary-900 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}
            >
              <div className="mt-1"><Home className={shippingMethod === 'home_delivery' ? 'text-primary-900' : 'text-gray-400'} size={24} /></div>
              <div>
                <h3 className="font-bold text-gray-800">宅配到府</h3>
                <p className="text-xs text-gray-500 mt-1">約 2-3 個工作天送達</p>
                <p className="text-xs text-primary-600 font-bold mt-2">運費 NT$ 100 (滿 2000 免運)</p>
              </div>
            </div>

            <div
              onClick={() => setShippingMethod('store_pickup')}
              className={`p-6 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-4 ${shippingMethod === 'store_pickup' ? 'border-primary-900 bg-primary-50' : 'border-gray-100 hover:border-gray-200'}`}
            >
              <div className="mt-1"><Store className={shippingMethod === 'store_pickup' ? 'text-primary-900' : 'text-gray-400'} size={24} /></div>
              <div>
                <h3 className="font-bold text-gray-800">教室自取</h3>
                <p className="text-xs text-gray-500 mt-1">林口本館櫃檯領取</p>
                <p className="text-xs text-green-600 font-bold mt-2">免運費</p>
              </div>
            </div>
          </div>

          <h3 className="text-lg font-bold text-gray-800 mt-4">收件人資訊</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text" placeholder="收件人姓名"
              value={address.recipient}
              onChange={e => setAddress({ ...address, recipient: e.target.value })}
              className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none"
            />
            <input
              type="tel" placeholder="聯絡電話"
              value={address.phone}
              onChange={e => setAddress({ ...address, phone: e.target.value })}
              className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none"
            />
          </div>

          {shippingMethod === 'home_delivery' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text" placeholder="城市 (如: 新北市)"
                  value={address.city}
                  onChange={e => setAddress({ ...address, city: e.target.value })}
                  className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none"
                />
                <input
                  type="text" placeholder="區域 (如: 林口區)"
                  value={address.district}
                  onChange={e => setAddress({ ...address, district: e.target.value })}
                  className="px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none"
                />
              </div>
              <input
                type="text" placeholder="詳細地址 (街道、巷弄、樓層)"
                value={address.detail}
                onChange={e => setAddress({ ...address, detail: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none"
              />
            </div>
          )}

          <div className="flex justify-end pt-4">
            <button
              onClick={() => setStep(2)}
              disabled={!address.recipient || !address.phone || (shippingMethod === 'home_delivery' && !address.detail)}
              className="px-8 py-3 bg-primary-900 text-white rounded-xl font-bold hover:bg-primary-950 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              下一步：付款
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-6">
            <h3 className="font-bold text-gray-800 mb-4">訂單明細</h3>
            <div className="space-y-3">
              {validItems.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-gray-600">{item!.name} x {item!.quantity}</span>
                  <span className="font-medium">NT$ {item!.price * item!.quantity}</span>
                </div>
              ))}
              <div className="border-t border-gray-200 pt-2 flex justify-between text-sm">
                <span className="text-gray-600">運費</span>
                <span className="font-medium">NT$ {shippingCost}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between text-lg font-bold text-primary-900">
                <span>總計</span>
                <span>NT$ {totalAmount}</span>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-serif text-primary-900">選擇付款方式</h2>
          <div className="space-y-3">
            <label className="flex items-center gap-4 p-5 bg-white border-2 border-[#06C755] bg-[#06C755]/5 rounded-2xl cursor-pointer transition-transform active:scale-[0.98]">
              <input type="radio" name="payment" defaultChecked className="hidden" />
              <div className="w-10 h-10 bg-[#06C755] rounded-full flex items-center justify-center text-white shrink-0 font-bold">L</div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800">LINE Pay</h4>
                <p className="text-xs text-gray-500">可用 LINE Points 折抵</p>
              </div>
              <div className="w-5 h-5 rounded-full bg-[#06C755] flex items-center justify-center text-white">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </label>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-3 text-gray-500 font-bold hover:text-gray-800 transition-colors"
            >
              上一步
            </button>
            <button
              onClick={handleCreateOrder}
              className="px-8 py-3 bg-[#06C755] text-white rounded-xl font-bold hover:bg-[#05b34c] shadow-lg transition-all"
            >
              使用 LINE Pay 付款 NT$ {totalAmount}
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="text-center animate-fade-in py-12">
          <div className="w-24 h-24 bg-green-100 text-[#06C755] rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner animate-float">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-serif text-primary-900 mb-2">訂購成功！</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            感謝您的購買。我們已收到訂單並會盡快為您安排出貨。您可以在「個人頁面」查看訂單狀態。
          </p>

          <div className="flex justify-center gap-4">
            <button onClick={() => navigate('/shop')} className="px-6 py-3 border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50">
              繼續購物
            </button>
            <button onClick={() => navigate('/profile')} className="px-6 py-3 bg-primary-900 text-white rounded-xl font-bold hover:bg-primary-950 shadow-md">
              查看訂單
            </button>
          </div>

          {/* Share & Earn Promo - Teachers Only */}
          {isAdmin && (
            <div className="mt-12 p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-[2.5rem] border border-blue-100 text-left relative overflow-hidden group max-w-md mx-auto">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 bg-white rounded-xl shadow-sm">
                    <Gift className="w-5 h-5 text-blue-600" />
                  </div>
                  <h4 className="font-bold text-blue-900">好物要跟好朋友分享 🎁</h4>
                </div>
                <p className="text-sm text-blue-700/80 mb-6 tracking-tight leading-relaxed">
                  將 AuraYoga 推薦給好友，當他們完成首次購課或買物，<br />
                  你們兩位都能獲得 <span className="font-bold text-blue-600">NT$ 100</span> 的推廣獎金！
                </p>
                <button
                  onClick={() => navigate('/admin')}
                  className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors"
                >
                  進入「後台 {'\u003e'} 推薦中心」
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all"></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Checkout;
