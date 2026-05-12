import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CreditCard, Gift, Star, CheckCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

const TopUp: React.FC = () => {
    const navigate = useNavigate();
    const { user, updateCredits } = useAuth();
    const { notify } = useNotification();
    const [selectedPackage, setSelectedPackage] = useState<string | null>('medium');
    const [isProcessing, setIsProcessing] = useState(false);

    const packages = [
        {
            id: 'small',
            points: 500,
            bonus: 0,
            price: 500,
            name: '輕量體驗包',
            desc: '適合單堂體驗或偶爾上課的你',
            color: 'bg-gray-50 border-gray-200',
            icon: <Star size={24} className="text-gray-400" />
        },
        {
            id: 'medium',
            points: 3000,
            bonus: 100,
            price: 3000,
            name: '常規回饋包',
            desc: '最受歡迎！適合每週固定練習',
            color: 'bg-primary-50 border-primary-200',
            icon: <Star size={24} className="text-primary-500" fill="currentColor" />,
            popular: true
        },
        {
            id: 'large',
            points: 10000,
            bonus: 500,
            price: 10000,
            name: '大戶尊榮包',
            desc: '長期規劃，點數越多越划算',
            color: 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200',
            icon: <Gift size={24} className="text-amber-500" />
        }
    ];

    const handlePurchase = () => {
        if (!selectedPackage) return;
        setIsProcessing(true);
        const pkg = packages.find(p => p.id === selectedPackage)!;

        // Simulate API / Payment Gateway
        setTimeout(() => {
            const totalPoints = pkg.points + pkg.bonus;
            updateCredits(totalPoints, `儲值: ${pkg.name}`);

            setIsProcessing(false);
            notify('success', `充值成功！獲得 ${totalPoints} 點`);
            navigate('/profile');
        }, 1500);
    };

    if (!user) {
        navigate('/login');
        return null;
    }

    const currentPkg = packages.find(p => p.id === selectedPackage);

    return (
        <div className="max-w-xl mx-auto px-4 py-8 pb-24 animate-fade-in">
            <button
                onClick={() => navigate('/profile')}
                className="flex items-center text-gray-500 hover:text-primary-900 mb-6 transition-colors"
            >
                <ChevronLeft size={20} />
                <span className="font-medium ml-1">返回個人檔案</span>
            </button>

            <div className="text-center mb-8">
                <h1 className="text-2xl font-serif font-bold text-gray-800 mb-2">點數儲值</h1>
                <p className="text-gray-500 text-sm">目前的餘額</p>
                <div className="text-4xl font-bold text-primary-900 mt-2">{user.credits} <span className="text-lg text-gray-400 font-normal">pts</span></div>
            </div>

            <div className="space-y-4 mb-8">
                {packages.map(pkg => (
                    <div
                        key={pkg.id}
                        onClick={() => setSelectedPackage(pkg.id)}
                        className={`relative p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 flex items-center gap-4 ${selectedPackage === pkg.id ? 'border-primary-900 shadow-md scale-[1.02]' : 'border-transparent hover:bg-gray-50'} ${pkg.color}`}
                    >
                        {pkg.popular && (
                            <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-xl rounded-tr-xl">
                                熱銷
                            </div>
                        )}
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white shadow-sm`}>
                            {pkg.icon}
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                                <h3 className="font-bold text-gray-800">{pkg.name}</h3>
                                <span className="font-bold text-lg">NT$ {pkg.price.toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-gray-500 mb-1">{pkg.desc}</p>
                            <div className="text-xs font-bold text-primary-700">
                                {pkg.points.toLocaleString()} 點
                                {pkg.bonus > 0 && <span className="text-amber-600 ml-1">+ 贈 {pkg.bonus} 點</span>}
                            </div>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedPackage === pkg.id ? 'border-primary-900 bg-primary-900 text-white' : 'border-gray-300 bg-white'}`}>
                            {selectedPackage === pkg.id && <CheckCircle size={14} />}
                        </div>
                    </div>
                ))}
            </div>

            {/* Payment Summary */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky bottom-4">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-500 text-sm">支付金額</span>
                    <span className="text-2xl font-bold text-gray-900">NT$ {currentPkg?.price.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-400 mb-6 bg-gray-50 p-3 rounded-lg">
                    <span className="flex items-center gap-1"><ShieldCheck size={12} /> 安全支付</span>
                    <span>支援 LINE Pay / 信用卡</span>
                </div>

                <button
                    onClick={handlePurchase}
                    disabled={isProcessing}
                    className="w-full py-4 bg-[#06C755] text-white rounded-xl font-bold text-lg shadow-lg hover:bg-[#05b34c] transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
                >
                    {isProcessing ? '處理中...' : '前往 LINE Pay 付款'}
                </button>
            </div>
        </div>
    );
};

export default TopUp;
