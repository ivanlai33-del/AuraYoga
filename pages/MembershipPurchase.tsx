import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MEMBERSHIP_PLANS, CONTACT_INFO } from '../constants';
import { ChevronLeft, Check, Mail, User, Activity, Calendar, AlertCircle } from 'lucide-react';

const MembershipPurchase: React.FC = () => {
  const { planId } = useParams();
  const navigate = useNavigate();
  const plan = MEMBERSHIP_PLANS.find(p => p.id === planId);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    age: '',
    experience: 'beginner', // beginner, intermediate, advanced
    condition: [] as string[], // pregnant, injury, surgery, none
    pregnantWeeks: '',
    injuryDetails: '',
    notes: ''
  });

  if (!plan) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-gray-500 mb-4">找不到此方案</p>
        <button onClick={() => navigate('/classes')} className="text-primary-900 font-bold hover:underline">
          返回課程頁面
        </button>
      </div>
    );
  }

  const handleConditionChange = (value: string) => {
    setFormData(prev => {
      if (value === 'none') {
        return { ...prev, condition: ['none'], pregnantWeeks: '', injuryDetails: '' };
      }
      const newConditions = prev.condition.includes('none') 
        ? [value] 
        : prev.condition.includes(value)
          ? prev.condition.filter(c => c !== value)
          : [...prev.condition, value];
      
      return { ...prev, condition: newConditions };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const conditionText = formData.condition.map(c => {
        if (c === 'pregnant') return `懷孕中 (${formData.pregnantWeeks} 週)`;
        if (c === 'injury') return `有舊傷/不適 (${formData.injuryDetails})`;
        if (c === 'surgery') return `近期有手術`;
        if (c === 'postpartum') return `產後修復`;
        if (c === 'none') return `無特殊狀況`;
        return c;
    }).join(', ');

    const experienceText = 
        formData.experience === 'beginner' ? '初學者 (0-6個月)' :
        formData.experience === 'intermediate' ? '有練習習慣 (6個月-2年)' : '資深練習者 (2年以上)';

    const subject = encodeURIComponent(`[方案購買申請] ${plan.name} - ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Lanny 老師,\n\n我希望能購買「${plan.name}」方案 (NT$ ${plan.price})。\n\n` +
      `以下是我的個人基本資料，請協助評估：\n` +
      `--------------------------------\n` +
      `姓名：${formData.name}\n` +
      `電話：${formData.phone}\n` +
      `年齡：${formData.age} 歲\n\n` +
      `【瑜伽經驗】\n${experienceText}\n\n` +
      `【身體狀況】\n${conditionText || '未填寫'}\n` +
      `${formData.notes ? `\n【備註/想跟老師說的話】\n${formData.notes}\n` : ''}` +
      `--------------------------------\n\n` +
      `請回覆匯款資訊，謝謝！`
    );

    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-24 animate-fade-in">
      <button 
        onClick={() => navigate('/classes')} 
        className="flex items-center text-gray-500 hover:text-primary-900 mb-6 transition-colors"
      >
        <ChevronLeft size={20} />
        <span className="font-medium ml-1">返回方案列表</span>
      </button>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className={`h-3 w-full ${plan.id === 'monthly' ? 'bg-primary-200' : plan.id === 'quarterly' ? 'bg-accent-green' : 'bg-primary-900'}`}></div>
        <div className="p-8">
            <h1 className="text-2xl font-serif text-primary-900 mb-2">購買 {plan.name}</h1>
            <p className="text-gray-500 mb-6">{plan.description}</p>
            <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-gray-100">
                <span className="text-3xl font-bold text-gray-800">NT$ {plan.price.toLocaleString()}</span>
                <span className="text-sm text-gray-400">/ {plan.enName}</span>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Basic Info */}
                <div className="space-y-4">
                    <h3 className="flex items-center gap-2 font-bold text-gray-800 text-lg">
                        <User size={20} className="text-primary-500"/> 基本資料
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-600 mb-1.5 ml-1">姓名</label>
                            <input 
                                type="text" 
                                required
                                value={formData.name}
                                onChange={e => setFormData({...formData, name: e.target.value})}
                                className="w-full px-4 py-3 bg-primary-50 border border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-600 mb-1.5 ml-1">電話</label>
                            <input 
                                type="tel" 
                                required
                                value={formData.phone}
                                onChange={e => setFormData({...formData, phone: e.target.value})}
                                className="w-full px-4 py-3 bg-primary-50 border border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-600 mb-1.5 ml-1">年齡</label>
                        <input 
                            type="number" 
                            required
                            value={formData.age}
                            onChange={e => setFormData({...formData, age: e.target.value})}
                            placeholder="讓老師評估適合的強度"
                            className="w-full px-4 py-3 bg-primary-50 border border-primary-100 rounded-xl focus:ring-2 focus:ring-primary-200 focus:outline-none"
                        />
                    </div>
                </div>

                {/* Experience */}
                <div className="space-y-4">
                    <h3 className="flex items-center gap-2 font-bold text-gray-800 text-lg">
                        <Activity size={20} className="text-primary-500"/> 瑜伽經驗
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                            { id: 'beginner', label: '初學者', desc: '0-6 個月' },
                            { id: 'intermediate', label: '有練習習慣', desc: '6個月-2年' },
                            { id: 'advanced', label: '資深練習者', desc: '2年以上' }
                        ].map(type => (
                            <label 
                                key={type.id}
                                className={`cursor-pointer p-3 rounded-xl border-2 transition-all text-center ${
                                    formData.experience === type.id 
                                    ? 'border-primary-900 bg-primary-50 text-primary-900' 
                                    : 'border-gray-100 text-gray-500 hover:border-primary-200'
                                }`}
                            >
                                <input 
                                    type="radio" 
                                    name="experience"
                                    value={type.id}
                                    checked={formData.experience === type.id}
                                    onChange={e => setFormData({...formData, experience: e.target.value})}
                                    className="hidden"
                                />
                                <div className="font-bold text-sm">{type.label}</div>
                                <div className="text-[10px] opacity-70">{type.desc}</div>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Physical Condition */}
                <div className="space-y-4">
                    <h3 className="flex items-center gap-2 font-bold text-gray-800 text-lg">
                        <AlertCircle size={20} className="text-primary-500"/> 身體狀況 (可複選)
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {[
                            { id: 'none', label: '無特殊狀況' },
                            { id: 'pregnant', label: '懷孕中' },
                            { id: 'postpartum', label: '產後修復' },
                            { id: 'injury', label: '舊傷/身體不適' },
                            { id: 'surgery', label: '近期有手術' },
                        ].map(cond => (
                             <label 
                                key={cond.id}
                                className={`cursor-pointer px-4 py-2 rounded-full border transition-all text-sm font-medium ${
                                    formData.condition.includes(cond.id)
                                    ? 'bg-primary-900 text-white border-primary-900' 
                                    : 'bg-white text-gray-600 border-gray-200 hover:border-primary-300'
                                }`}
                            >
                                <input 
                                    type="checkbox" 
                                    value={cond.id}
                                    checked={formData.condition.includes(cond.id)}
                                    onChange={() => handleConditionChange(cond.id)}
                                    className="hidden"
                                />
                                {cond.label}
                            </label>
                        ))}
                    </div>

                    {/* Conditional Inputs */}
                    {formData.condition.includes('pregnant') && (
                        <div className="animate-fade-in bg-accent-lavender/20 p-4 rounded-xl">
                            <label className="block text-xs font-bold text-gray-700 mb-1.5">目前懷孕週數</label>
                            <input 
                                type="text" 
                                value={formData.pregnantWeeks}
                                onChange={e => setFormData({...formData, pregnantWeeks: e.target.value})}
                                placeholder="例如：24週"
                                className="w-full px-3 py-2 bg-white border border-primary-100 rounded-lg focus:outline-none text-sm"
                            />
                        </div>
                    )}

                    {formData.condition.includes('injury') && (
                        <div className="animate-fade-in bg-red-50 p-4 rounded-xl">
                            <label className="block text-xs font-bold text-gray-700 mb-1.5">請說明受傷部位或不適狀況</label>
                            <input 
                                type="text" 
                                value={formData.injuryDetails}
                                onChange={e => setFormData({...formData, injuryDetails: e.target.value})}
                                placeholder="例如：右膝蓋半月板磨損、下背容易痠痛..."
                                className="w-full px-3 py-2 bg-white border border-red-100 rounded-lg focus:outline-none text-sm"
                            />
                        </div>
                    )}
                </div>

                <div className="pt-4">
                    <button 
                        type="submit"
                        className="w-full py-4 bg-primary-900 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-primary-950 transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        <Mail size={20} />
                        送出購買申請
                    </button>
                    <p className="text-center text-xs text-gray-400 mt-3">
                        送出後將開啟您的郵件軟體，請確認內容無誤後寄出。<br/>老師收到後會盡快回覆您匯款帳號。
                    </p>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default MembershipPurchase;