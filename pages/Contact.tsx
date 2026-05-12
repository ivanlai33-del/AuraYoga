import React, { useState, useMemo, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Briefcase, Users, Handshake, User, Sparkles, MessageCircle, Instagram, Youtube, Facebook, Edit, Save, Plus, Trash, Eye, EyeOff, Layout } from 'lucide-react';
import { CONTACT_INFO, CONTACT_INTRO_VARIANTS, SOCIAL_LINKS } from '../constants';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import ImagePicker from '../components/ImagePicker';

const Contact: React.FC = () => {
  const { persona, siteContent, updateSiteContent, addInquiry } = useData();
  const { user, isAdmin } = useAuth();
  const brandName = user?.name || 'Aura Yoga';

  // --- State ---
  const [isEditMode, setIsEditMode] = useState(false);

  // Local state for form submission
  const [selectedType, setSelectedType] = useState('community');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // --- Derived Data ---
  // Ensure contact info exists, fallback to constants/defaults if missing
  const contactInfo = siteContent.contact?.info || {
    phone: CONTACT_INFO.phone,
    address: CONTACT_INFO.address,
    email: CONTACT_INFO.email,
    line: CONTACT_INFO.line,
    googleMapsUrl: CONTACT_INFO.googleMapsUrl
  };

  const contactOptions = siteContent.contact?.options || {
    community: true,
    corporate: true,
    product: true,
    private: true,
    workshop: true,
    general: true
  };

  const customLocations = siteContent.contact?.locations || [];

  // Randomly select one contact intro from the persona engine (only if not edited manually in the future)
  // For now, we use the intro from siteContent if available, else random
  const displayIntro = siteContent.contact?.intro || (
    persona?.variants && persona.variants.length > 0
      ? persona.variants[Math.floor(Math.random() * persona.variants.length)].contactIntro
      : "期待與您的合作！"
  );

  const cooperationTypes = [
    { id: 'community', label: '社區/社團開課', icon: <Users size={20} />, desc: '為鄰里或特定社團量身打造' },
    { id: 'corporate', label: '企業瑜伽包班', icon: <Briefcase size={20} />, desc: '提升員工健康與專注力' },
    { id: 'product', label: '品牌產品合作', icon: <Handshake size={20} />, desc: '瑜伽輔具、服飾或聯名推廣' },
    { id: 'private', label: '一對一私教', icon: <User size={20} />, desc: '專屬客製化的深度指導' },
    { id: 'workshop', label: '工作坊/講座', icon: <Sparkles size={20} />, desc: '特定主題的深度探討課程' },
    { id: 'general', label: '一般諮詢/其他', icon: <MessageCircle size={20} />, desc: '其他任何想詢問的事項' },
  ];

  // Filter types based on visibility options
  const visibleTypes = cooperationTypes.filter(type => contactOptions[type.id as keyof typeof contactOptions]);

  // --- Handlers ---

  const handleUpdateInfo = (key: keyof typeof contactInfo, value: string) => {
    updateSiteContent({
      contact: {
        ...siteContent.contact,
        info: { ...contactInfo, [key]: value }
      }
    });
  };

  const handleUpdateOption = (key: string, visible: boolean) => {
    updateSiteContent({
      contact: {
        ...siteContent.contact,
        options: { ...contactOptions, [key]: visible }
      }
    });
  };

  const handleAddLocation = () => {
    const newLocation = {
      id: Date.now().toString(),
      name: '新教室',
      address: '請輸入地址',
      link: 'https://maps.google.com'
    };
    updateSiteContent({
      contact: {
        ...siteContent.contact,
        locations: [...customLocations, newLocation]
      }
    });
  };

  const handleUpdateLocation = (id: string, field: 'name' | 'address' | 'link', value: string) => {
    const updated = customLocations.map(loc => loc.id === id ? { ...loc, [field]: value } : loc);
    updateSiteContent({
      contact: { ...siteContent.contact, locations: updated }
    });
  };

  const handleRemoveLocation = (id: string) => {
    const updated = customLocations.filter(loc => loc.id !== id);
    updateSiteContent({
      contact: { ...siteContent.contact, locations: updated }
    });
  };

  const handleUpdateIntro = (val: string) => {
    updateSiteContent({
      contact: { ...siteContent.contact, intro: val }
    });
  };

  const handleBgChange = (url: string) => {
    updateSiteContent({
      contact: { ...siteContent.contact, backgroundImage: url }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('submitting');

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
      const typeLabel = cooperationTypes.find(t => t.id === selectedType)?.label || selectedType;

      addInquiry({
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        type: 'cooperation', // You might want to distinguish types
        status: 'new',
        date: new Date().toISOString()
      });

      setSubmitStatus('success');
      setFormData({ name: '', phone: '', email: '', message: '' });

      // Auto-hide success message
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } catch (err) {
      console.error(err);
      setSubmitStatus('error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 pb-24 relative">

      {/* Admin Toggle */}
      {isAdmin && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            className={`px-6 py-3 rounded-full font-bold shadow-xl transition-all flex items-center gap-2 ${isEditMode
                ? 'bg-primary-900 text-white hover:bg-primary-800'
                : 'bg-white text-primary-900 hover:bg-gray-50 border border-gray-200'
              }`}
          >
            {isEditMode ? <Save size={20} /> : <Edit size={20} />}
            {isEditMode ? '完成編輯' : '編輯頁面'}
          </button>
        </div>
      )}

      {/* Background Image Customization (Only in Edit Mode) */}
      {isEditMode && (
        <div className="mb-8 p-6 bg-white rounded-3xl border-2 border-dashed border-primary-200 animate-fade-in">
          <h3 className="font-bold text-primary-900 mb-4 flex items-center gap-2">
            <Layout size={20} />
            頁面設定
          </h3>
          <ImagePicker
            label="更換左側形象圖"
            value={siteContent.contact?.backgroundImage || ''}
            onChange={handleBgChange}
            aspectRatio="video"
          />
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8 md:gap-12">

        {/* Left Column: Map & Info */}
        <div className="bg-white rounded-[3rem] shadow-sm overflow-hidden p-2 md:p-0 flex flex-col h-full animate-fade-in">

          {/* Map / Location / Background Image */}
          <div className="bg-gray-200 h-[300px] relative group rounded-[2.5rem] overflow-hidden m-2 md:m-0 md:rounded-b-none md:rounded-t-[3rem]">
            {/* If user added custom locations, we might show a list or carousel? 
                For now, we keep the main background image logic, but maybe overlay custom locations text?
                Actually, let's keep the design consistent: 
                If NO custom locations -> Show default map/image block with address overlay.
                If Custom locations -> Render them below or replace this block?
                Let's stick to the prompt: "fallback to existing map logic".
            */}
            <img
              src={siteContent.contact?.backgroundImage || "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}
              className="w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
              alt="Studio Corner"
            />
            <div className="absolute inset-0 bg-black/10"></div>

            {/* Default Location Overlay (Only if no custom locations or explicitly wanted) */}
            {customLocations.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/95 backdrop-blur-md p-6 rounded-[2rem] shadow-2xl text-center max-w-xs border border-white/50">
                  <div className="w-10 h-10 bg-primary-100 text-primary-900 rounded-full flex items-center justify-center mx-auto mb-3">
                    <MapPin size={20} />
                  </div>
                  {isEditMode ? (
                    <div className="space-y-2 mb-4">
                      <input
                        value={contactInfo.address}
                        onChange={(e) => handleUpdateInfo('address', e.target.value)}
                        className="w-full text-center text-sm border-b border-primary-200 focus:outline-none bg-transparent"
                        placeholder="輸入地址"
                      />
                      <input
                        value={contactInfo.googleMapsUrl}
                        onChange={(e) => handleUpdateInfo('googleMapsUrl', e.target.value)}
                        className="w-full text-center text-[10px] text-gray-400 border-b border-gray-200 focus:outline-none bg-transparent"
                        placeholder="Google Maps 連結"
                      />
                    </div>
                  ) : (
                    <>
                      <p className="font-bold text-gray-800 text-base mb-1">{contactInfo.address}</p>
                      <p className="text-xs text-gray-500 mb-4">（我們在這裡）</p>
                    </>
                  )}

                  <a
                    href={contactInfo.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full px-5 py-2.5 bg-primary-900 text-white rounded-xl text-xs font-bold hover:bg-primary-950 transition-all duration-300 hover:scale-105 shadow-lg text-center"
                  >
                    開啟 Google Maps 導航
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className="p-8 md:p-10 flex flex-col justify-center flex-grow">
            <h1 className="text-3xl font-serif text-primary-900 mb-8">聯絡{brandName}</h1>

            {/* Private Tutor Locations List (If Any) */}
            {(customLocations.length > 0 || isEditMode) && (
              <div className="mb-8 space-y-3">
                {customLocations.map((loc) => (
                  <div key={loc.id} className="p-4 bg-primary-50 rounded-2xl border border-primary-100 relative group">
                    {isEditMode ? (
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <input
                            value={loc.name}
                            onChange={(e) => handleUpdateLocation(loc.id, 'name', e.target.value)}
                            className="font-bold text-primary-900 bg-transparent border-b border-primary-200 w-2/3 focus:outline-none"
                          />
                          <button onClick={() => handleRemoveLocation(loc.id)} className="text-red-400 hover:text-red-600 p-1">
                            <Trash size={14} />
                          </button>
                        </div>
                        <input
                          value={loc.address}
                          onChange={(e) => handleUpdateLocation(loc.id, 'address', e.target.value)}
                          className="text-xs text-gray-600 bg-transparent border-b border-primary-200 w-full focus:outline-none"
                        />
                        <input
                          value={loc.link}
                          onChange={(e) => handleUpdateLocation(loc.id, 'link', e.target.value)}
                          className="text-[10px] text-gray-400 bg-transparent border-b border-primary-200 w-full focus:outline-none"
                          placeholder="地圖連結..."
                        />
                      </div>
                    ) : (
                      <a href={loc.link} target="_blank" rel="noopener noreferrer" className="block">
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin size={16} className="text-primary-600" />
                          <h3 className="font-bold text-primary-900">{loc.name}</h3>
                        </div>
                        <p className="text-xs text-gray-600 pl-6">{loc.address}</p>
                      </a>
                    )}
                  </div>
                ))}

                {isEditMode && customLocations.length < 3 && (
                  <button
                    onClick={handleAddLocation}
                    className="w-full py-3 border-2 border-dashed border-primary-200 rounded-2xl text-primary-400 font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary-50 transition-colors"
                  >
                    <Plus size={16} />
                    新增教學地點
                  </button>
                )}
              </div>
            )}


            <div className="space-y-6">
              <div className="flex items-start group">
                <div className="w-12 h-12 bg-accent-green/30 rounded-2xl flex items-center justify-center text-primary-900 flex-shrink-0 mr-4 group-hover:bg-accent-green transition-colors">
                  <Phone size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 mb-0.5">預約專線</h3>
                  {isEditMode ? (
                    <input
                      value={contactInfo.phone}
                      onChange={(e) => handleUpdateInfo('phone', e.target.value)}
                      className="w-full border-b border-primary-200 focus:outline-none bg-transparent py-1"
                    />
                  ) : (
                    <p className="text-gray-600 font-medium tracking-wide">{contactInfo.phone}</p>
                  )}
                  <p className="text-xs text-gray-400 mt-0.5">服務時間：每日 10:00 - 21:00</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-12 h-12 bg-accent-pink/30 rounded-2xl flex items-center justify-center text-primary-900 flex-shrink-0 mr-4 group-hover:bg-accent-pink transition-colors">
                  <Mail size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 mb-0.5">電子信箱</h3>
                  {isEditMode ? (
                    <input
                      value={contactInfo.email}
                      onChange={(e) => handleUpdateInfo('email', e.target.value)}
                      className="w-full border-b border-primary-200 focus:outline-none bg-transparent py-1"
                    />
                  ) : (
                    <p className="text-gray-600">{contactInfo.email}</p>
                  )}
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-12 h-12 bg-accent-lavender/40 rounded-2xl flex items-center justify-center text-primary-900 flex-shrink-0 mr-4 group-hover:bg-accent-lavender transition-colors">
                  <Clock size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-0.5">營業時間</h3>
                  <p className="text-sm text-gray-600">週一至週五：10:00 - 21:30</p>
                  <p className="text-sm text-gray-600">週六、週日：09:00 - 18:00</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <a
                  href={SOCIAL_LINKS.line}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-14 bg-[#06C755] text-white rounded-xl font-bold hover:bg-[#05b34c] transition-all duration-300 hover:scale-105 shadow-md text-xs flex items-center justify-center gap-2"
                >
                  <MessageCircle size={16} />
                  LINE 官方
                </a>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-14 bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-500 text-white rounded-xl font-bold hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-md text-xs flex items-center justify-center gap-2"
                >
                  <Instagram size={16} />
                  Instagram
                </a>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-14 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all duration-300 hover:scale-105 shadow-md text-xs flex items-center justify-center gap-2"
                >
                  <Facebook size={16} />
                  Facebook
                </a>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-14 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all duration-300 hover:scale-105 shadow-md text-xs flex items-center justify-center gap-2"
                >
                  <Youtube size={16} />
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Collaboration Form */}
        <div className="bg-white rounded-[3rem] shadow-sm p-8 md:p-12 border border-gray-100 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-2xl font-serif text-primary-900 mb-2">聯絡 {brandName}</h2>

          {isEditMode ? (
            <div className="mb-6">
              <label className="text-xs font-bold text-primary-400 mb-1 block">編輯介紹語</label>
              <textarea
                value={displayIntro}
                onChange={(e) => handleUpdateIntro(e.target.value)}
                rows={3}
                className="w-full text-sm text-gray-600 bg-primary-50 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
            </div>
          ) : (
            <p className="text-gray-500 text-sm mb-6 leading-relaxed bg-primary-50/50 p-4 rounded-xl border border-primary-100">
              {displayIntro}
            </p>
          )}

          {submitStatus === 'success' ? (
            <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-2xl flex flex-col items-center justify-center text-center py-12 animate-fade-in">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Send size={32} className="text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">訊息已發送！</h3>
              <p className="text-sm opacity-80">我们会盡快與您聯繫。</p>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* 6 Grid Buttons for Cooperation Type */}
              <div>
                <div className="flex justify-between items-center mb-3 ml-1">
                  <label className="block text-xs font-bold text-gray-600">我想諮詢...</label>
                  {isEditMode && <span className="text-[10px] text-primary-500 font-bold bg-primary-100 px-2 py-0.5 rounded-full">點擊眼睛圖示切換顯示</span>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {cooperationTypes.map((type) => {
                    const isVisible = contactOptions[type.id as keyof typeof contactOptions];

                    if (!isVisible && !isEditMode) return null;

                    return (
                      <div
                        key={type.id}
                        className={`
                            relative p-3 rounded-2xl border-2 transition-all duration-300 flex flex-col gap-2 
                            ${!isVisible && isEditMode ? 'opacity-50 border-dashed border-gray-300' : ''}
                            ${selectedType === type.id
                            ? 'border-primary-900 bg-primary-50 cursor-pointer'
                            : 'border-gray-100 bg-white hover:border-primary-200 cursor-pointer'
                          }
                        `}
                        onClick={() => {
                          if (!isEditMode) setSelectedType(type.id);
                        }}
                      >
                        {isEditMode && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUpdateOption(type.id, !isVisible);
                            }}
                            className={`absolute top-2 right-2 p-1.5 rounded-full z-10 ${isVisible ? 'bg-primary-100 text-primary-600' : 'bg-gray-200 text-gray-500'}`}
                          >
                            {isVisible ? <Eye size={12} /> : <EyeOff size={12} />}
                          </button>
                        )}

                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${selectedType === type.id ? 'bg-primary-900 text-white' : 'bg-gray-100 text-gray-400'
                          }`}>
                          {type.icon}
                        </div>
                        <div>
                          <div className={`text-sm font-bold ${selectedType === type.id ? 'text-primary-900' : 'text-gray-700'}`}>
                            {type.label}
                          </div>
                          <div className="text-[10px] text-gray-400 leading-tight mt-0.5">
                            {type.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1.5 ml-1">聯絡人姓名</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-primary-50 border border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none text-sm transition-all focus:scale-[1.01]"
                      placeholder="怎麼稱呼您？"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1.5 ml-1">聯絡電話</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-primary-50 border border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none text-sm transition-all focus:scale-[1.01]"
                      placeholder="09xx-xxx-xxx"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5 ml-1">電子信箱</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-primary-50 border border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none text-sm transition-all focus:scale-[1.01]"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1.5 ml-1">詳細需求或訊息</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-primary-50 border border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none text-sm resize-none transition-all focus:scale-[1.01]"
                    placeholder="請告訴我們關於合作的具體想法、預計時間或地點..."
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitStatus === 'submitting'}
                className={`w-full h-14 bg-primary-900 text-white rounded-xl font-bold hover:bg-primary-950 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg flex items-center justify-center gap-2 mt-2 ${submitStatus === 'submitting' ? 'opacity-80 cursor-wait' : ''}`}
              >
                {submitStatus === 'submitting' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>發送中...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>送出合作邀約</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;