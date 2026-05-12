
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CLASS_TYPES } from '../constants';
import { CheckCircle, AlertCircle, Smartphone, ChevronLeft, Calendar, Clock, User, Sparkles, Gift } from 'lucide-react';
import { useNotification } from '../contexts/NotificationContext';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

const Booking: React.FC = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const { notify } = useNotification();
  const { user, isAdmin, updateCredits, addBooking } = useAuth();
  const { schedule, updateClassAttendees } = useData();

  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  // Form State
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [isNewStudent, setIsNewStudent] = useState(true); // Default to true for demo

  // Use dynamic schedule from context
  const session = schedule.find(s => s.id === sessionId);
  const classInfo = session ? CLASS_TYPES.find(c => c.id === session.classTypeId) : null;

  useEffect(() => {
    if (!session || !classInfo) {
      navigate('/classes');
    }
  }, [session, classInfo, navigate]);

  if (!session || !classInfo) return null;

  const originalPrice = 500;
  const finalPrice = isNewStudent ? originalPrice / 2 : originalPrice;

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);

      // 1. Deduct points (if not new student demo logic)
      if (!isNewStudent) {
        updateCredits(-1, `預約課程: ${classInfo.name}`);
      }

      // 2. Add to User Bookings
      addBooking(session.id);

      // 3. Add to Schedule Attendance (Mock logic for demo)
      if (user) {
        updateClassAttendees(session.id, user.id, 'booked' as any); // Type assertion for demo
      }

      // 4. Send Notification
      notify('line', `Lanny Yoga: 預約成功！您已預約 ${session.date} ${session.time} 的 ${classInfo.name} 課程。`);
    }, 2000);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6 pb-12">
      {/* Header with Back Button */}
      {step < 3 && (
        <div className="flex items-center mb-6">
          <button onClick={() => step === 1 ? navigate('/classes') : setStep(1)} className="p-2 -ml-2 text-gray-500 hover:text-primary-900 transition-colors" title="返回">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-800 ml-2">
            {step === 1 ? '預約資訊' : '付款確認'}
          </h1>
        </div>
      )}

      {step === 1 && (
        <div className="animate-fade-in space-y-6">
          {/* Class Summary Card */}
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex gap-5 items-center">
            <img src={session.image || classInfo.image} alt={classInfo.name} className="w-20 h-20 rounded-2xl object-cover shadow-sm" />
            <div>
              <h3 className="text-lg font-bold text-gray-800 leading-tight mb-1">{classInfo.name}</h3>
              <div className="text-sm text-gray-500 space-y-1">
                <div className="flex items-center gap-1"><Calendar size={12} /> {new Date(session.date).toLocaleDateString()}</div>
                <div className="flex items-center gap-1"><Clock size={12} /> {session.time}</div>
                <div className="flex items-center gap-1"><User size={12} /> {session.instructor}</div>
              </div>
            </div>
          </div>

          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">姓名</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full h-12 px-5 bg-primary-50 border border-primary-100 rounded-2xl focus:ring-2 focus:ring-primary-200 focus:outline-none focus:border-primary-300 shadow-sm text-gray-700 placeholder-gray-400 transition-all duration-200 focus:scale-[1.01]"
                  placeholder="請輸入您的真實姓名"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">聯絡電話</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full h-12 px-5 bg-primary-50 border border-primary-100 rounded-2xl focus:ring-2 focus:ring-primary-200 focus:outline-none focus:border-primary-300 shadow-sm text-gray-700 placeholder-gray-400 transition-all duration-200 focus:scale-[1.01]"
                  placeholder="09xx-xxx-xxx"
                />
              </div>
            </div>

            {/* New Student Toggle */}
            <div
              onClick={() => setIsNewStudent(!isNewStudent)}
              className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 flex items-center gap-3 ${isNewStudent ? 'bg-accent-pink/10 border-accent-pink scale-[1.02]' : 'bg-white border-gray-100 hover:border-gray-200'}`}
            >
              <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${isNewStudent ? 'bg-accent-pink border-accent-pink text-white' : 'border-gray-300 bg-white'}`}>
                {isNewStudent && <CheckCircle size={14} />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-800">我是新學員</span>
                  {isNewStudent && <span className="bg-red-400 text-white text-[10px] px-2 py-0.5 rounded-full font-bold animate-pulse">50% OFF</span>}
                </div>
                <p className="text-xs text-gray-500">首次體驗享半價優惠</p>
              </div>
              <Sparkles className={isNewStudent ? 'text-accent-pink' : 'text-gray-200'} size={20} />
            </div>

            <div className="bg-primary-50/50 p-4 rounded-2xl flex items-start gap-3 text-xs text-primary-800 leading-relaxed">
              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
              <p>預約成功後，我們將透過簡訊或 LINE 發送上課注意事項。請確保電話號碼正確。</p>
            </div>

            {/* Step 1 Button - Moved directly below text as requested */}
            <button
              type="submit"
              disabled={!name || !phone}
              className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg transition-all duration-300 transform mt-2 ${(!name || !phone)
                ? 'bg-gray-200 text-gray-400 scale-100 cursor-not-allowed'
                : 'bg-primary-900 text-white hover:bg-primary-950 hover:scale-[1.02] active:scale-[0.98]'
                }`}
            >
              下一步
            </button>
          </form>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fade-in">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm text-center mb-6 border border-gray-100">
            <p className="text-gray-500 text-sm mb-1">應付金額</p>
            <div className="flex items-center justify-center gap-2 text-primary-900">
              <span className="text-4xl font-serif font-bold">NT$ {finalPrice}</span>
              {isNewStudent && <span className="text-lg text-gray-300 line-through decoration-gray-300">NT$ {originalPrice}</span>}
            </div>
            {isNewStudent && <p className="text-accent-pink font-bold text-sm mt-2">✨ 已折抵 NT$ {originalPrice - finalPrice}</p>}
          </div>

          <h3 className="font-bold text-gray-800 mb-4 ml-2">選擇付款方式</h3>
          <div className="space-y-3 mb-8">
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
            <label className="flex items-center gap-4 p-5 bg-gray-50 border border-gray-100 rounded-2xl opacity-60 cursor-not-allowed">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white shrink-0 font-bold">C</div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800">信用卡</h4>
                <p className="text-xs text-gray-500">系統維護中</p>
              </div>
            </label>
          </div>

          {/* Step 2 Payment Button */}
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg transition-all duration-300 transform bg-[#06C755] text-white hover:bg-[#05b34c] hover:scale-[1.02] active:scale-[0.98]"
          >
            {isProcessing ? '處理中...' : (
              <>
                <Smartphone size={20} />
                <span>使用 LINE Pay 付款</span>
              </>
            )}
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white rounded-[2.5rem] p-10 text-center animate-fade-in shadow-xl mt-8">
          <div className="w-24 h-24 bg-green-100 text-[#06C755] rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner animate-float">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">預約成功！</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            我們已收到您的款項。<br />請準備好輕鬆的心情，我們教室見。
          </p>

          <div className="bg-primary-50 rounded-2xl p-6 text-left mb-8 border border-primary-100">
            <p className="text-xs text-primary-400 uppercase tracking-wider mb-2">Order ID #LNY-{Math.floor(Math.random() * 10000)}</p>
            <h3 className="font-bold text-gray-800 text-lg">{classInfo.name}</h3>
            <p className="text-gray-600 mt-1 flex items-center gap-2"><Calendar size={14} /> {new Date(session.date).toLocaleDateString()}</p>
            <p className="text-gray-600 mt-1 flex items-center gap-2"><Clock size={14} /> {session.time}</p>
          </div>

          <div className="flex flex-col gap-3">
            <button onClick={() => navigate('/classes')} className="w-full py-3.5 border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50 hover:text-gray-800 transition-all duration-300">
              繼續預約
            </button>
            <button onClick={() => navigate('/')} className="w-full py-3.5 bg-primary-900 text-white rounded-xl font-bold hover:bg-primary-950 shadow-md transition-all duration-300">
              回首頁
            </button>
          </div>

          {/* Share & Earn Promo - Teachers Only */}
          {isAdmin && (
            <div className="mt-8 p-6 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-[2rem] border border-blue-100 text-left relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <Gift className="w-5 h-5 text-indigo-600" />
                  <h4 className="font-bold text-indigo-900">一人一半，感情不散 🎁</h4>
                </div>
                <p className="text-sm text-indigo-700/80 mb-4 tracking-tight">
                  分享您的專屬連結給朋友，當他們完成首次預約，<br />
                  你們雙方都能獲得 <span className="font-bold text-indigo-600">NT$ 100</span> 獎勵金！
                </p>
                <button
                  onClick={() => navigate('/admin')}
                  className="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  進入「後台 {'\u003e'} 推薦中心」獲取連結
                  <ChevronLeft className="w-4 h-4 rotate-180" />
                </button>
              </div>
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all"></div>
            </div>
          )}

          {/* AI Cross-sell / Alternatives */}
          <div className="mt-12 pt-8 border-t border-gray-100 text-left">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={16} className="text-yellow-500" />
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">AI 推薦探索 (Smart Picks)</h4>
            </div>
            <div className="space-y-3">
              {schedule
                .filter(s => s.id !== sessionId && s.spots > 0 && s.classTypeId === session.classTypeId)
                .slice(0, 2)
                .map(alt => {
                  const altInfo = CLASS_TYPES.find(c => c.id === alt.classTypeId);
                  return (
                    <div key={alt.id} className="bg-gray-50 p-4 rounded-2xl flex items-center justify-between group hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-primary-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-primary-900 font-bold text-xs shadow-sm">
                          {new Date(alt.date).getDate()}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-800">{altInfo?.name}</p>
                          <p className="text-[10px] text-gray-400">{alt.time} | 剩餘 {alt.spots} 席</p>
                        </div>
                      </div>
                      <button onClick={() => navigate(`/booking/${alt.id}`)} className="text-[10px] bg-white border border-gray-200 px-3 py-1.5 rounded-lg font-bold text-primary-900 hover:bg-primary-900 hover:text-white transition-colors">
                        預訂下週
                      </button>
                    </div>
                  );
                })
              }
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking;
