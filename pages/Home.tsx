
import React, { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, User, ChevronRight, MapPin, Calendar, Share2, ChevronLeft, Edit2, Save, X, ImageIcon, Users, Layout, Globe, Target, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { MARKETING_COPIES, CONTACT_INFO, LANNY_PROFILE } from '../constants';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import ImagePicker from '../components/ImagePicker';

const Home: React.FC = () => {
  const { schedule, classTypes, homeHeroImages, persona, siteSettings, siteContent, updateSiteContent, updateHomeHeroImages } = useData();
  const { user, isAdmin } = useAuth();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editForm, setEditForm] = useState(siteContent.home);

  const brandName = user?.name || 'Aura Yoga'; // Dynamic Brand Name

  // Sync editForm with siteContent
  useEffect(() => {
    setEditForm(siteContent.home);
  }, [siteContent.home]);

  // Carousel timer
  useEffect(() => {
    if (!homeHeroImages || homeHeroImages.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % homeHeroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [homeHeroImages]);

  // Select a random marketing copy from the persona engine if not manually set
  const displayCopy = useMemo(() => {
    if (siteContent.home.headline) {
      return { headline: siteContent.home.headline, subline: siteContent.home.subline };
    }
    const variants = persona?.variants || [];
    if (variants.length === 0) return { headline: brandName, subline: "Professional Yoga" };
    // We use the first variant by default if no manual copy
    return variants[0].hero;
  }, [persona, brandName, siteContent.home]);

  // Show all classes for the "Month" view, sorted by date
  const monthlyClasses = [...schedule].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const handleSave = () => {
    updateSiteContent({ home: editForm });
    setIsEditMode(false);
  };

  return (
    <div className="animate-fade-in pb-12 relative">
      {/* Admin Toggle */}
      {isAdmin && (
        <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-3">
          <button
            onClick={() => {
              if (isEditMode) handleSave();
              else setIsEditMode(true);
            }}
            className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all ${isEditMode ? 'bg-green-500 text-white' : 'bg-primary-900 text-white hover:scale-110'}`}
          >
            {isEditMode ? <Save size={24} /> : <Edit2 size={24} />}
          </button>
          {isEditMode && (
            <button
              onClick={() => {
                setIsEditMode(false);
                setEditForm(siteContent.home);
              }}
              className="w-14 h-14 rounded-full bg-white text-gray-400 shadow-xl flex items-center justify-center hover:text-red-500 transition-colors"
            >
              <X size={24} />
            </button>
          )}
        </div>
      )}

      {/* Condensed Hero Carousel Section - Height reduced to 40vh */}
      <div className={`relative h-[40vh] w-full overflow-hidden rounded-b-[2rem] shadow-md mb-8 group ${isEditMode ? 'ring-4 ring-primary-500 ring-inset' : ''}`}>
        {homeHeroImages?.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Yoga Studio ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${idx === currentImageIndex ? 'opacity-100 scale-105' : 'opacity-0 scale-100'}`}
            style={{ transitionProperty: 'opacity, transform' }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-primary-100/90"></div>

        {/* Image Picker Overlay in Edit Mode */}
        {isEditMode && (
          <div className="absolute top-4 right-4 z-40 bg-white/90 backdrop-blur p-4 rounded-3xl shadow-xl w-64 animate-scale-in">
            <h4 className="text-xs font-bold text-gray-800 mb-3 flex items-center gap-2">
              <ImageIcon size={14} /> 管理輪播圖片 ({homeHeroImages.length}/5)
            </h4>
            <div className="space-y-3">
              {homeHeroImages.map((url, idx) => (
                <div key={idx} className="flex gap-2">
                  <div className="flex-1 min-w-0">
                    <ImagePicker
                      value={url}
                      onChange={(newUrl) => {
                        const newImages = [...homeHeroImages];
                        newImages[idx] = newUrl;
                        updateHomeHeroImages(newImages);
                      }}
                      aspectRatio="video"
                    />
                  </div>
                </div>
              ))}
              {homeHeroImages.length < 5 && (
                <button
                  onClick={() => updateHomeHeroImages([...homeHeroImages, ''])}
                  className="w-full py-2 border-2 border-dashed border-gray-200 rounded-xl text-xs font-bold text-gray-400 hover:border-primary-300 hover:text-primary-600 transition-colors"
                >
                  + 新增圖片
                </button>
              )}
            </div>
          </div>
        )}

        {/* Carousel Indicators */}
        {homeHeroImages?.length > 1 && (
          <>
            <div className="absolute bottom-6 flex gap-2 left-1/2 -translate-x-1/2 z-30">
              {homeHeroImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${idx === currentImageIndex ? 'bg-white w-4' : 'bg-white/40'}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            {/* Nav Arrows - Mobile hidden, desktop visible on hover */}
            <button
              onClick={() => setCurrentImageIndex(prev => (prev - 1 + homeHeroImages.length) % homeHeroImages.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-black/20 backdrop-blur-sm text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/40"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => setCurrentImageIndex(prev => (prev + 1) % homeHeroImages.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-black/20 backdrop-blur-sm text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/40"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Centered Text Content */}
        <div className="relative h-full flex flex-col justify-center items-center text-center px-6 max-w-7xl mx-auto z-10">
          <span className="bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full text-primary-900 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm transform translate-y-2">
            {brandName} Studio
          </span>

          {isEditMode ? (
            <div className="w-full max-w-xl space-y-4 animate-scale-in">
              <input
                type="text"
                value={editForm.headline || ''}
                onChange={(e) => setEditForm({ ...editForm, headline: e.target.value })}
                className="w-full bg-white/20 backdrop-blur-md border-2 border-white/50 rounded-2xl px-6 py-4 text-2xl md:text-3xl font-serif text-white text-center placeholder:text-white/30 focus:bg-white/30 outline-none transition-all"
                placeholder="輸入主標題..."
              />
              <textarea
                value={editForm.subline || ''}
                onChange={(e) => setEditForm({ ...editForm, subline: e.target.value })}
                className="w-full bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-2xl px-6 py-4 text-lg text-white text-center placeholder:text-white/30 focus:bg-white/20 outline-none transition-all resize-none h-24"
                placeholder="輸入副標題..."
              />
            </div>
          ) : (
            <h1 className="text-3xl md:text-5xl font-serif text-white mb-2 shadow-sm drop-shadow-lg leading-tight animate-fade-in">
              {displayCopy.headline}<br />
              <span className="italic font-light text-2xl md:text-3xl block mt-2">{displayCopy.subline}</span>
            </h1>
          )}
        </div>
      </div>

      {/* Monthly Schedule Section */}
      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-lg font-bold text-primary-900 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-primary-900 rounded-full"></span>
            本月活力課表 (Upcoming)
          </h2>
          <div className="flex items-center gap-3">
            <button
              className="text-xs text-primary-900 bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full border border-primary-200 flex items-center gap-1.5 hover:bg-primary-50 transition-all active:scale-95"
              onClick={() => {
                const refParam = user ? `?ref=${user.id}` : '';
                const shareUrl = `${window.location.origin}/${refParam}`;

                if (window.liff?.isApiAvailable('shareTargetPicker')) {
                  window.liff.shareTargetPicker([{
                    type: "text",
                    text: `我非常推薦 Lanny 老師的瑜伽課！🔥\n專業正位、溫暖有力，快來和我一起流汗練習吧！\n\n網址：${shareUrl}`
                  }]).then((res: any) => {
                    if (res) {
                      // Share success
                    }
                  }).catch((err: any) => {
                    console.error("LIFF Share failed", err);
                  });
                } else {
                  navigator.clipboard.writeText(shareUrl);
                  alert("推薦連結已複製！請貼上分享給好友，或在 LINE 內點擊分享。");
                }
              }}
            >
              <Share2 size={12} /> 推薦好友
            </button>
            <Link to="/classes" className="text-xs text-gray-500 hover:text-primary-900 flex items-center gap-1 transition-colors">
              完整行事曆 <ChevronRight size={14} />
            </Link>
          </div>
        </div>

        {/* Compact Grid Layout (3 columns on desktop) */}
        {monthlyClasses.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center shadow-sm border border-gray-100">
            <p className="text-gray-400">目前尚無課程安排</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {monthlyClasses.map((session) => {
              const classInfo = classTypes.find(c => c.id === session.classTypeId);
              if (!classInfo) return null;
              const isFull = session.spots === 0;

              return (
                <div key={session.id} className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex flex-row gap-3 hover:shadow-md hover:border-primary-200 transition-all duration-200 group items-center relative overflow-hidden">
                  {/* AI Conversion Optimization Badges */}
                  {session.spots > 0 && session.spots <= 3 && (
                    <div className="absolute top-0 right-0 bg-orange-500 text-white text-[8px] font-bold px-2 py-0.5 rounded-bl-lg z-10 animate-pulse">
                      最後 {session.spots} 席!
                    </div>
                  )}
                  {session.spots === 0 && (
                    <div className="absolute top-0 right-0 bg-gray-400 text-white text-[8px] font-bold px-2 py-0.5 rounded-bl-lg z-10">
                      已滿額
                    </div>
                  )}
                  {classInfo.difficulty === 'Trial' && (
                    <div className="absolute top-0 right-0 bg-primary-900 text-white text-[8px] font-bold px-2 py-0.5 rounded-bl-lg z-10">
                      體驗課程
                    </div>
                  )}
                  {/* Compact Image */}
                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 relative">
                    <img src={session.image || classInfo.image} alt={classInfo.name} className="w-full h-full object-cover" />
                    {/* Super compact duration tag */}
                    <div className={`absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-[1px] text-white text-[9px] font-medium text-center py-0.5`}>
                      {classInfo.duration}
                    </div>
                  </div>

                  {/* Compact Info Area */}
                  <div className="flex-1 min-w-0 flex flex-col justify-center h-full">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-sm font-bold text-gray-800 leading-tight truncate pr-1 group-hover:text-primary-900 transition-colors">{classInfo.name}</h3>
                    </div>

                    {/* Detailed Info Lines */}
                    <div className="space-y-0.5">
                      <div className="flex items-center text-[11px] text-gray-600 font-medium">
                        <Calendar size={10} className="mr-1.5 text-primary-400" />
                        <span className="text-primary-900">{new Date(session.date).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' })}</span>
                        <span className="mx-1 text-gray-300">|</span>
                        <span>{session.time}</span>
                      </div>

                      <a
                        href={CONTACT_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-[10px] text-gray-500 hover:text-primary-900 transition-colors"
                      >
                        <MapPin size={10} className="mr-1.5 text-primary-400" />
                        <span>林口本館</span>
                      </a>
                    </div>
                  </div>

                  {/* Prominent Action Button - Updated to Bright Orange */}
                  <div className="shrink-0 self-center pl-1">
                    <Link
                      to={`/booking/${session.id}`}
                      className={`flex items-center justify-center px-4 py-2 rounded-lg transition-all shadow-sm ${isFull
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                        : 'bg-orange-500 text-white hover:bg-orange-600 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg'
                        }`}
                      onClick={(e) => isFull && e.preventDefault()}
                    >
                      <span className="text-xs font-bold whitespace-nowrap mr-1">{isFull ? '候補' : '預約'}</span>
                      {!isFull && <ArrowRight size={12} />}
                    </Link>
                    {/* Remaining spots indicator below button */}
                    {!isFull && (
                      <div className="text-[9px] text-center text-primary-600 mt-1 font-medium">
                        剩 {session.spots} 位
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Referral Link for Brand Planning */}
      {siteSettings?.showReferralLink && (
        <div className="max-w-7xl mx-auto px-4 mt-12 mb-8 text-center animate-fade-in">
          <a
            href={`${window.location.origin}/?ref=${LANNY_PROFILE.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-900/60 hover:text-primary-900 font-bold transition-all group"
          >
            <span className="text-xs tracking-widest uppercase">AuraYoga 你的品牌規劃師</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      )}

      {/* --- SaaS Landing Page Content Appended Below --- */}
      
      {/* Pain Points Section */}
      <section className="py-24 px-4 relative bg-white mt-12 rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
          <div className="max-w-6xl mx-auto">
              <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="text-center mb-16 space-y-4"
              >
                  <div className="text-accent-gold font-bold text-[12px] tracking-[0.2em] uppercase">Pain Points</div>
                  <h2 className="text-3xl md:text-4xl font-bold text-primary-900">瑜伽教學外的行政惡夢，我們都懂</h2>
                  <p className="text-base text-primary-900/60 max-w-2xl mx-auto">讓系統幫您自動化瑣碎的對帳與提醒，把時間還給生活與備課。</p>
              </motion.div>
              <div className="grid md:grid-cols-3 gap-6">
                  {[
                      { title: "多頭馬車的預約惡夢", desc: "還在用 Google 表單？每天在 IG 與 LINE 之間來回確認名額、手動核對匯款後五碼？", icon: Users },
                      { title: "缺乏專業的品牌門面", desc: "只有 IG 帳號，沒有一個能完整呈現教學理念、專業資歷與完整課表的專屬網站？", icon: Layout },
                      { title: "學生維護耗時費力", desc: "學生常忘記來上課？不知道誰已經一個月沒來？難以針對熟客推廣你的嚴選商品？", icon: Clock }
                  ].map((pain, i) => (
                      <motion.div key={i} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{delay: i*0.1}} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:shadow-lg transition-shadow">
                          <div className="w-12 h-12 bg-red-50 text-red-400 rounded-xl flex items-center justify-center mb-6"><pain.icon size={24} /></div>
                          <h3 className="text-lg font-bold text-primary-900 mb-3">{pain.title}</h3>
                          <p className="text-sm text-primary-900/60 leading-relaxed">{pain.desc}</p>
                      </motion.div>
                  ))}
              </div>
          </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[#FAF8F6] px-4 relative">
          <div className="max-w-6xl mx-auto">
              <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-center mb-16 space-y-4"
              >
                  <div className="text-accent-gold font-bold text-[12px] tracking-[0.2em] uppercase">Core Solutions</div>
                  <h2 className="text-3xl md:text-4xl font-bold text-primary-900">四大核心功能，完整事業板塊</h2>
                  <p className="text-base font-light text-primary-900/60">為您省下每月數十小時的行政瑣事，大幅提升課程轉換率。</p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                      { icon: Globe, title: "頂級個人品牌網", desc: "不再受限於社群平台。放上專業形象與教學理念，內建多種藝廊級版型。", color: "bg-accent-gold/10 text-accent-gold" },
                      { icon: Calendar, title: "零死角預約系統", desc: "常態課、期課輕鬆管理。學生一鍵查看剩餘名額並報名，自動計算會籍效期。", color: "bg-primary-900/5 text-primary-900" },
                      { icon: Target, title: "深度 LINE CRM", desc: "課前 24 小時自動發送提醒。後台一鍵群發訊息給「30天未到課」學員。", color: "bg-accent-gold/10 text-accent-gold" },
                      { icon: ShieldCheck, title: "老師嚴選商城", desc: "把好物推薦變現。建立專屬微商場，學員預約課程時可順手帶一件輔具。", color: "bg-primary-900/5 text-primary-900" }
                  ].map((feature, idx) => (
                      <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: idx * 0.1 }} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all">
                          <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}><feature.icon size={24} /></div>
                          <h3 className="text-lg font-bold text-primary-900 mb-3">{feature.title}</h3>
                          <p className="text-sm font-light text-primary-900/60 leading-relaxed">{feature.desc}</p>
                      </motion.div>
                  ))}
              </div>
          </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-4 relative overflow-hidden bg-white">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} className="max-w-4xl mx-auto bg-primary-900 rounded-[3rem] p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 p-10 opacity-5 rotate-12 scale-150"><Sparkles size={200} className="text-white/20" /></div>
              <div className="text-accent-gold font-bold text-[12px] tracking-[0.2em] mb-4 relative z-10 uppercase">Pricing</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8 relative z-10 leading-tight">比聘請行政助理更划算的選擇</h2>
              
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 max-w-sm mx-auto mb-10 relative z-10 border border-white/20">
                  <h3 className="text-xl font-bold text-accent-gold mb-2">Professional Pro 專業版</h3>
                  <div className="flex justify-center items-end gap-2 mb-6">
                      <span className="text-4xl font-bold">NT$ 880</span><span className="text-white/60 mb-1">/ 月</span>
                  </div>
                  <ul className="text-left space-y-3 text-sm text-white/80 mb-6">
                      <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-accent-gold" /> 完整個人品牌網頁與 AI 生成</li>
                      <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-accent-gold" /> LINE Pay 金流一鍵對接</li>
                      <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-accent-gold" /> 無上限學員名單管理</li>
                      <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-accent-gold" /> 嚴選商城功能與訂單管理</li>
                  </ul>
              </div>

              <p className="mb-10 text-primary-100/80 text-lg font-light relative z-10 max-w-xl mx-auto">
                  每個月不到一堂私教課的費用，換來每天多出 2 小時的備課與休息時間。
              </p>
              <Link to="/portal/builder" className="bg-accent-gold text-white px-12 py-4 rounded-full font-bold tracking-widest hover:bg-white hover:text-primary-900 transition-all inline-block relative z-10 shadow-lg uppercase">
                  免費體驗 14 天
              </Link>
          </motion.div>
      </section>

    </div>
  );
};

export default Home;
