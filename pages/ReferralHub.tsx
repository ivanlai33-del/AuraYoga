import React, { useState } from 'react';
import {
    Users,
    Gift,
    Share2,
    Copy,
    CheckCircle2,
    Award,
    TrendingUp,
    MessageSquare,
    Facebook,
    ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

const ReferralHub: React.FC = () => {
    const { currentUser, isAdmin } = useAuth();
    const { addNotification } = useNotification();
    const [copied, setCopied] = useState(false);
    const navigate = useNavigate();

    // Protection: Only teachers/admins can see this page
    React.useEffect(() => {
        if (currentUser && !isAdmin) {
            navigate('/');
        }
    }, [currentUser, isAdmin, navigate]);

    // Generate a unique referral link (simulated)
    const referralCode = currentUser?.id?.slice(-6).toUpperCase() || 'REFER6';
    const referralLink = `${window.location.origin}/?ref=${referralCode}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(referralLink);
        setCopied(true);
        addNotification('success', '連結已複製！快分享給朋友吧 🎁');
        setTimeout(() => setCopied(false), 2000);
    };

    const shareStats = [
        { label: '成功推薦', value: currentUser?.referralCount || 0, icon: Users, color: 'text-blue-500' },
        { label: '累積獎勵', value: `NT$ ${(currentUser?.referralCount || 0) * 100}`, icon: Gift, color: 'text-purple-500' },
        { label: '邀請中', value: 2, icon: TrendingUp, color: 'text-orange-500' },
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Hero Header */}
            <div className="text-center mb-12 animate-fade-up">
                <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">
                    分享喜悅，獲得獎勵 🌟
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    好的課程值得被更多人看見。邀請好友加入 AuraYoga，
                    雙方都能獲得 <span className="font-bold text-blue-600">NT$ 100</span> 課程抵用金！
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {shareStats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center space-x-4">
                            <div className={`p-3 rounded-2xl bg-gray-50 ${stat.color}`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Referral Card */}
                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-2xl font-bold mb-6 flex items-center">
                            <Share2 className="w-6 h-6 mr-2" />
                            您的專屬分享連結
                        </h2>

                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 mb-6 group transition-all hover:bg-white/15">
                            <p className="text-xs text-white/60 mb-1 uppercase tracking-wider font-bold">推薦連結</p>
                            <div className="flex items-center justify-between">
                                <span className="font-mono text-sm truncate mr-4">
                                    {referralLink}
                                </span>
                                <button
                                    onClick={handleCopy}
                                    className="p-2 hover:bg-white/20 rounded-xl transition-colors"
                                >
                                    {copied ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => window.open(`http://line.me/R/msg/text/?好東西分享給你！加入 AuraYoga 跟著我一起練瑜伽：${referralLink}`)}
                                className="flex items-center justify-center p-3 bg-[#06C755] hover:bg-[#05b34c] rounded-xl font-bold transition-all transform active:scale-95"
                            >
                                <MessageSquare className="w-5 h-5 mr-2" />
                                LINE 分享
                            </button>
                            <button
                                onClick={handleCopy}
                                className="flex items-center justify-center p-3 bg-white/20 hover:bg-white/30 rounded-xl font-bold transition-all transform active:scale-95"
                            >
                                <Copy className="w-5 h-5 mr-2" />
                                複製連結
                            </button>
                        </div>
                    </div>

                    {/* Decorative shapes */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-400/20 rounded-full blur-3xl"></div>
                </div>

                {/* How it works */}
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                        <Award className="w-6 h-6 mr-2 text-yellow-500" />
                        獎勵規則
                    </h2>
                    <div className="space-y-6">
                        <div className="flex items-start space-x-4">
                            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 font-bold">1</div>
                            <div>
                                <h3 className="font-bold text-gray-900">發送邀請</h3>
                                <p className="text-gray-500 text-sm">將您的連結分享給尚未註冊 AuraYoga 的朋友。</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 font-bold">2</div>
                            <div>
                                <h3 className="font-bold text-gray-900">朋友註冊並購課</h3>
                                <p className="text-gray-500 text-sm">朋友透過連結完成註冊，並完成首次課程預約或產品购买。</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 font-bold">3</div>
                            <div>
                                <h3 className="font-bold text-gray-900">雙向獎勵</h3>
                                <p className="text-gray-500 text-sm">系統自動為您與朋友各存入 NT$ 100 獎勵金，可用於抵扣任何費用。</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Milestone Progress - Tiered Design */}
            <div className="mt-12 bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm overflow-hidden relative group">
                <div className="relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 mb-1 flex items-center">
                                <Award className="w-6 h-6 mr-2 text-indigo-500" />
                                年度推廣階梯獎勵
                            </h2>
                            <p className="text-gray-500 text-sm">解鎖專屬續約折扣，最高可獲得一年免費訂閱！</p>
                        </div>
                        <div className="mt-4 md:mt-0 text-right">
                            <span className="text-3xl font-black text-indigo-600">{currentUser?.annualReferralCount || 0}</span>
                            <span className="text-gray-400 font-bold ml-1">/ 400 人全攻略</span>
                        </div>
                    </div>

                    {/* Tiered Progress Bar */}
                    <div className="relative h-6 bg-gray-100 rounded-full mb-10 mt-4">
                        {/* Progress Fill */}
                        <div
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 transition-all duration-1000 ease-out rounded-full shadow-lg"
                            style={{ width: `${Math.min(((currentUser?.annualReferralCount || 0) / 400) * 100, 100)}%` }}
                        >
                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </div>

                        {/* Tier Markers */}
                        {[
                            { label: '85折', value: 50, pos: '12.5%' },
                            { label: '75折', value: 200, pos: '50%' },
                            { label: '全免+65折', value: 400, pos: '100%' },
                        ].map((tier, i) => (
                            <div key={i} className="absolute top-1/2 -translate-y-1/2" style={{ left: tier.pos }}>
                                <div className={`w-0.5 h-8 bg-white/50 absolute left-1/2 -translate-x-1/2 -top-1`}></div>
                                <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
                                    <span className={`px-2 py-1 rounded-lg text-[10px] font-black border ${(currentUser?.referralCount || 0) >= tier.value
                                        ? 'bg-green-500 border-green-600 text-white'
                                        : 'bg-white border-gray-200 text-gray-400'
                                        }`}>
                                        {tier.label}
                                    </span>
                                </div>
                                <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-gray-400">
                                    {tier.value}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                        <div className={`p-4 rounded-2xl border ${(currentUser?.referralCount || 0) >= 50 ? 'bg-green-50 border-green-100' : 'bg-gray-50 border-transparent'}`}>
                            <h4 className="font-bold text-gray-800 text-sm mb-1">初級夥伴 (50人)</h4>
                            <p className="text-xs text-gray-500">次年續訂享 85 折優惠</p>
                        </div>
                        <div className={`p-4 rounded-2xl border ${(currentUser?.referralCount || 0) >= 200 ? 'bg-green-50 border-green-100' : 'bg-gray-50 border-transparent'}`}>
                            <h4 className="font-bold text-gray-800 text-sm mb-1">中級夥伴 (200人)</h4>
                            <p className="text-xs text-gray-500">次年續訂享 75 折優惠</p>
                        </div>
                        <div className={`p-4 rounded-2xl border ${(currentUser?.referralCount || 0) >= 400 ? 'bg-indigo-50 border-indigo-100 ring-2 ring-indigo-200' : 'bg-gray-50 border-transparent'}`}>
                            <h4 className="font-bold text-indigo-900 text-sm mb-1">鑽石合伙人 (400人)</h4>
                            <p className="text-[10px] text-indigo-700 font-medium whitespace-pre-wrap">延長 1 年 + 期滿永久 65 折</p>
                        </div>
                    </div>
                </div>

                {/* Background Glow */}
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-50 rounded-full blur-3xl group-hover:bg-indigo-100/50 transition-all"></div>
            </div>

            {/* Leaderboard or Recent Activity (Conceptual) */}
            <div className="mt-12 bg-gray-50 rounded-[2.5rem] p-8 md:p-12 overflow-hidden relative">
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
                    <div className="mb-6 md:mb-0">
                        <h2 className="text-3xl font-black text-gray-900 mb-2">打造您的影響力社群</h2>
                        <p className="text-gray-600">已累積超過 500 位教練透過 AuraYoga 建立了自己的學員推薦網絡。</p>
                    </div>
                    <button className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center hover:bg-gray-800 transition-colors shadow-lg">
                        查看全球排行榜
                        <ExternalLink className="w-4 h-4 ml-2" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReferralHub;
