
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { useNotification } from '../contexts/NotificationContext';
import { Product, ScheduledClass } from '../types';
import MediaLibrary from '../components/MediaLibrary';
import ImagePicker from '../components/ImagePicker';
import { Users, Calendar, Plus, Package, ShoppingBag, Edit, Trash2, LogOut, X, Image as ImageIcon, CheckSquare, Layout, Save, Palette, Sparkles, Hash, ArrowRight, Trophy, Gift, Link as LinkIcon, Share2, Copy, CheckCircle, Lightbulb, TrendingUp, AlertCircle, Sparkle, DollarSign, BarChart2, PieChart, CreditCard, Download, Wand2, Instagram, MessageCircle, Facebook, Mail } from 'lucide-react';
import { THEMES, ALL_SIZES, MEMBERSHIP_PLANS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDashboard: React.FC = () => {
    const { user, isAdmin, logout } = useAuth();
    const {
        schedule, products, orders, classTypes, teacherProfile, homeHeroImages, users,
        deleteClass, deleteProduct, updateOrderStatus, addProduct, updateProduct,
        addClass, updateClass, updateClassAttendees, updateTeacherProfile, updateHomeHeroImages,
        updateUserRole, updateUserCredits, currentTheme, updateTheme, updateThemeColors, saveCustomTheme, deleteCustomTheme, persona, generatePersona, updateClassType,
        siteSettings, updateSiteSettings, inquiries, updateInquiryStatus, deleteInquiry, siteContent, updateSiteContent
    } = useData();
    const { notify } = useNotification();
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState<'schedule' | 'products' | 'orders' | 'attendance' | 'students' | 'content' | 'inquiries' | 'billing' | 'subscription'>('schedule');
    const [searchTerm, setSearchTerm] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(true);

    // --- State: Student Modal ---
    const [showStudentModal, setShowStudentModal] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<any>(null);

    // --- State: Products ---
    const [showProductModal, setShowProductModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [productForm, setProductForm] = useState<Partial<Product>>({
        name: '', price: 0, category: 'Apparel', description: '', image: '', images: [], stock: 0, status: 'published',
        weight: '', dimensions: '', shippingCost: 60, volume: '', availableSizes: []
    });

    // --- State: Classes ---
    const [showClassModal, setShowClassModal] = useState(false);
    const [editingClass, setEditingClass] = useState<ScheduledClass | null>(null);
    const [classForm, setClassForm] = useState<Partial<ScheduledClass>>({
        date: '',
        time: '10:00',
        classTypeId: 'beginner',
        instructor: user?.name || 'AuraYoga',
        spots: 15,
        capacity: 15,
        image: ''
    });

    // --- State: Content Management ---
    const [heroImagesInput, setHeroImagesInput] = useState<string[]>(homeHeroImages);
    const [teacherImageInput, setTeacherImageInput] = useState(teacherProfile.image);
    const [contentForm, setContentForm] = useState(siteContent);
    const [personaTagsInput, setPersonaTagsInput] = useState(persona.tags.join(' '));
    const [isGenerating, setIsGenerating] = useState(false);
    const [isGeneratingImage, setIsGeneratingImage] = useState(false);

    // Sync with context on load
    React.useEffect(() => {
        if (siteContent) setContentForm(siteContent);
    }, [siteContent]);

    const LockedFeatureOverlay = ({ title, description }: { title: string, description: string }) => (
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-center p-8 rounded-[2.5rem]">
            <div className="bg-white p-4 rounded-full shadow-xl mb-4">
                <Sparkles size={32} className="text-yellow-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-500 max-w-md mb-8">{description}</p>
            <button
                onClick={() => setActiveTab('subscription')}
                className="bg-primary-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-primary-950 transition-all shadow-lg hover:shadow-xl active:scale-95"
            >
                升級方案以解鎖
            </button>
        </div>
    );

    const generateInsights = () => {
        const insights: any[] = [];

        // 1. Popularity Insight
        const classPopularity = classTypes.map(ct => {
            const sessions = schedule.filter(s => s.classTypeId === ct.id);
            const totalCapacity = sessions.reduce((acc, s) => acc + s.capacity, 0);
            const totalBooked = sessions.reduce((acc, s) => acc + (s.capacity - (s.spots || 0)), 0);
            const rate = totalCapacity > 0 ? (totalBooked / totalCapacity) * 100 : 0;
            return { ...ct, rate };
        }).sort((a, b) => b.rate - a.rate);

        if (classPopularity.length > 0 && classPopularity[0].rate > 50) {
            insights.push({
                id: '1',
                type: 'popular',
                title: `${classPopularity[0].name} 極其熱選`,
                advice: `該課程近期報名率達 ${Math.round(classPopularity[0].rate)}%。建議在週末下午時段加開一堂，預估可增加 15-20% 營收。`,
                score: 95,
                impact: 'high',
                actionLabel: '安排加開'
            });
        }

        // 2. Underrated / Low Performance
        const lowPerf = classPopularity.find(c => c.rate < 30 && schedule.filter(s => s.classTypeId === c.id).length > 0);
        if (lowPerf) {
            insights.push({
                id: '2',
                type: 'underrated',
                title: `${lowPerf.name} 報名率偏低`,
                advice: `此課程目前報名率僅 ${Math.round(lowPerf.rate)}%。建議將其標記為「限時試堂優惠」或調整至平日晚間 19:30 時段以吸引上班族。`,
                score: 42,
                impact: 'medium',
                actionLabel: '優化時段'
            });
        }

        // 3. Time Slot Optimization
        insights.push({
            id: '3',
            type: 'time_slot',
            title: '平日清晨加乘潛力',
            advice: '數據顯示早上 7:30 - 8:30 的冥想類課程全球趨勢正在上升。Lanny 老師目前的清晨時段尚未開發，建議新增一個 45 分鐘的「活力晨練」。',
            score: 82,
            impact: 'high',
            actionLabel: '建立新系列'
        });

        return insights;
    };

    if (!user || !isAdmin) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <p className="text-gray-500 mb-4">權限不足</p>
                <button onClick={() => navigate('/login')} className="text-primary-900 font-bold hover:underline">
                    返回登入
                </button>
            </div>
        );
    }

    // --- Content Handlers ---
    // --- Content Handlers ---
    const handleSaveContent = () => {
        updateHomeHeroImages(heroImagesInput.filter(url => url.trim() !== ''));
        updateTeacherProfile({ ...teacherProfile, image: teacherImageInput });
        updateSiteContent(contentForm);
        notify('success', '網站內容與圖片已更新！');
    };

    const handleAddHeroImage = () => {
        if (heroImagesInput.length < 5) {
            setHeroImagesInput([...heroImagesInput, '']);
        } else {
            notify('error', '首頁輪播圖最多 5 張');
        }
    };

    const handleRemoveHeroImage = (index: number) => {
        const newImages = heroImagesInput.filter((_, i) => i !== index);
        setHeroImagesInput(newImages.length > 0 ? newImages : ['']);
    };

    const handleHeroImageChange = (index: number, value: string) => {
        const newImages = [...heroImagesInput];
        newImages[index] = value;
        setHeroImagesInput(newImages);
    };

    const handleGenerateTeacherImage = () => {
        setIsGeneratingImage(true);
        // Simulate AI Image Generation
        setTimeout(() => {
            const aiImages = [
                'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1510894347713-fc3ad6c7b8c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            ];
            const randomImg = aiImages[Math.floor(Math.random() * aiImages.length)];
            setTeacherImageInput(randomImg);
            setIsGeneratingImage(false);
            notify('success', 'AI 形象照生成成功！');
        }, 2000);
    };

    const handleGeneratePersona = () => {
        setIsGenerating(true);
        const tags = personaTagsInput.split(/[ ,#]+/).filter(t => t.trim() !== '').map(t => `#${t}`);

        setTimeout(() => {
            generatePersona(tags);
            setIsGenerating(false);
            notify('success', 'AI 人設生成成功！已更新全站文案。');
        }, 1500); // Visual feedback
    };

    // --- Product Handlers ---
    const handleEditProduct = (p: Product) => {
        setEditingProduct(p);
        setProductForm({
            ...p,
            images: p.images || [p.image], // Ensure images array exists
            availableSizes: p.availableSizes || []
        });
        setShowProductModal(true);
    };

    const handleAddProductClick = () => {
        setEditingProduct(null);
        setProductForm({
            name: '', price: 0, category: 'Apparel', description: '', image: '', images: [''], stock: 0, status: 'published',
            weight: '', dimensions: '', shippingCost: 60, volume: '', availableSizes: []
        });
        setShowProductModal(true);
    }

    const handleSaveProduct = () => {
        if (!productForm.name || !productForm.price) return;

        // Ensure main image is set from the first image in the array
        const mainImage = productForm.images && productForm.images.length > 0 ? productForm.images[0] : '';
        const cleanImages = productForm.images?.filter(img => img.trim() !== '') || [];

        const productData = {
            ...productForm,
            image: mainImage,
            images: cleanImages
        } as Product;

        if (editingProduct) {
            updateProduct({ ...editingProduct, ...productData });
        } else {
            addProduct({
                ...productData,
                id: Math.random().toString(36).substr(2, 9),
            });
        }
        setShowProductModal(false);
        setEditingProduct(null);
    };

    const handleImageChange = (index: number, value: string) => {
        const newImages = [...(productForm.images || [])];
        newImages[index] = value;
        setProductForm({ ...productForm, images: newImages });
    };

    const addImageField = () => {
        if ((productForm.images?.length || 0) < 5) {
            setProductForm({ ...productForm, images: [...(productForm.images || []), ''] });
        }
    };

    const removeImageField = (index: number) => {
        const newImages = [...(productForm.images || [])];
        newImages.splice(index, 1);
        setProductForm({ ...productForm, images: newImages });
    };

    const toggleSize = (size: string) => {
        const currentSizes = productForm.availableSizes || [];
        if (currentSizes.includes(size)) {
            setProductForm({ ...productForm, availableSizes: currentSizes.filter(s => s !== size) });
        } else {
            setProductForm({ ...productForm, availableSizes: [...currentSizes, size] });
        }
    };

    // --- Class Handlers ---
    const handleEditClass = (s: ScheduledClass) => {
        setEditingClass(s);
        setClassForm({
            date: s.date,
            time: s.time,
            classTypeId: s.classTypeId,
            instructor: s.instructor,
            spots: s.spots,
            capacity: s.capacity,
            image: s.image || '' // Added image
        });
        setShowClassModal(true);
    };

    const handleSaveClass = () => {
        if (!classForm.date || !classForm.time || !classForm.classTypeId) return;

        if (editingClass) {
            const updatedClass: ScheduledClass = {
                ...editingClass,
                classTypeId: classForm.classTypeId!,
                date: classForm.date!,
                time: classForm.time!,
                instructor: classForm.instructor || user?.name || 'Aura Yoga',
                capacity: Number(classForm.capacity),
                spots: Number(classForm.capacity),
                image: classForm.image // Save image
            };
            updateClass(updatedClass);
        } else {
            const newClass: ScheduledClass = {
                id: Math.random().toString(36).substr(2, 9),
                classTypeId: classForm.classTypeId!,
                date: classForm.date!,
                time: classForm.time!,
                instructor: classForm.instructor || user?.name || 'Aura Yoga',
                spots: Number(classForm.capacity),
                capacity: Number(classForm.capacity),
                image: classForm.image // Save image
            };
            addClass(newClass);
        }

        setShowClassModal(false);
        setEditingClass(null);
        setClassForm({
            date: '',
            time: '10:00',
            classTypeId: 'beginner',
            instructor: user?.name || 'Aura Yoga',
            spots: 15,
            capacity: 15,
            image: ''
        });
    };

    const handleAddClassClick = () => {
        setEditingClass(null);
        setClassForm({
            date: '',
            time: '10:00',
            classTypeId: 'beginner',
            instructor: user?.name || 'Aura Yoga',
            spots: 15,
            capacity: 15,
            image: ''
        });
        setShowClassModal(true);
    }

    const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL'];

    return (
        <div className="min-h-screen bg-[#FDFCFB] pb-32 relative overflow-hidden">
            {/* Global Silk Layer in Admin */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[80vw] h-[80vw] bg-accent-gold/5 rounded-full blur-[120px] animate-silk-flow-1"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-[70vw] h-[70vw] bg-primary-900/5 rounded-full blur-[100px] animate-silk-flow-2"></div>
            </div>

            {/* Admin Header - Silk Style */}
            <div className="bg-primary-900 text-white pt-12 pb-24 px-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-5 animate-enso-breathe"><Sparkles size={200} /></div>
                <div className="max-w-7xl mx-auto flex justify-between items-center relative z-10">
                    <div className="space-y-2">
                        <div className="text-accent-gold font-bold text-[10px] tracking-[0.5em] uppercase">STUDIO CONTROL</div>
                        <h1 className="text-4xl font-cinzel font-bold tracking-tighter uppercase">{user?.name || 'Aura'} Sanctuary Admin</h1>
                        <div className="flex items-center gap-4">
                            <p className="text-white/40 text-[10px] font-bold tracking-widest uppercase">System Operational</p>
                            <button
                                onClick={() => setIsSubscribed(!isSubscribed)}
                                className={`text-[9px] font-bold px-3 py-1 rounded-full border tracking-widest transition-all ${isSubscribed ? 'bg-accent-gold text-white border-accent-gold/20' : 'bg-white/5 text-white/30 border-white/10'}`}
                            >
                                {isSubscribed ? 'PRECISION PRO' : 'ASCENSION REQUIRED'}
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-8">
                        <Link to="/microsite" className="text-[10px] font-bold tracking-[0.4em] text-white/40 hover:text-white transition-colors uppercase">View Sanctuary</Link>
                        <button onClick={() => { logout(); navigate('/'); }} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-primary-900 transition-all duration-700" title="Depart System">
                            <LogOut size={20} strokeWidth={1.5} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-12 -mt-12 relative z-10">
                {/* Stats Cards - Glassmorphic Bento */}
                <div className="grid grid-cols-3 gap-8 mb-12">
                    {[
                        { label: 'Total Curations', val: orders.length, color: 'text-primary-900' },
                        { label: 'Essence Items', val: products.length, color: 'text-primary-900' },
                        { label: 'Active Rituals', val: schedule.length, color: 'text-accent-gold' }
                    ].map((stat, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white/60 backdrop-blur-3xl p-10 rounded-[3rem] shadow-2xl border-silk group relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-light-sweep opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="text-primary-900/20 text-[10px] font-bold uppercase tracking-[0.4em] mb-4">{stat.label}</div>
                            <div className={`text-5xl font-cinzel font-bold ${stat.color} tracking-tighter group-hover:scale-105 transition-transform duration-700`}>{stat.val}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Main Content Area - Editorial Workspace */}
                <div className="bg-white/40 backdrop-blur-3xl rounded-[4rem] shadow-2xl border-silk overflow-hidden min-h-[800px] flex flex-col">
                    {/* Tabs - Boutique Interaction */}
                    <div className="border-b border-accent-gold/10 bg-white/40 p-4">
                        <div className="flex flex-wrap gap-2">
                            {[
                                { id: 'schedule', icon: <Calendar size={16} />, label: 'Rituals' },
                                { id: 'attendance', icon: <CheckSquare size={16} />, label: 'Presence' },
                                { id: 'students', icon: <Users size={16} />, label: 'Lineage' },
                                { id: 'products', icon: <Package size={16} />, label: 'Boutique' },
                                { id: 'orders', icon: <ShoppingBag size={16} />, label: 'Curations' },
                                { id: 'content', icon: <Layout size={16} />, label: 'Atelier' },
                                { id: 'inquiries', icon: <LinkIcon size={16} />, label: 'Invitations' },
                                { id: 'billing', icon: <DollarSign size={16} />, label: 'Prosperity' },
                                { id: 'subscription', icon: <Sparkles size={16} />, label: 'Ascension' }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`relative px-8 py-4 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase transition-all duration-700 flex items-center gap-3 overflow-hidden ${activeTab === tab.id ? 'bg-primary-900 text-white shadow-xl' : 'text-primary-900/30 hover:text-primary-900 hover:bg-white'}`}
                                >
                                    {tab.icon} {tab.label}
                                    {activeTab === tab.id && (
                                        <motion.div 
                                            layoutId="adminTabGlow"
                                            className="absolute inset-0 bg-accent-gold/10 blur-xl animate-pulse"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-16 flex-grow">
                        {/* --- SCHEDULE TAB --- */}
                        {activeTab === 'schedule' && (
                            <div className="animate-fade-in">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="font-bold text-gray-800">課程列表</h2>
                                    <button
                                        onClick={isSubscribed ? handleAddClassClick : () => notify('error', '請升級方案以新增更多課程')}
                                        className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors shadow-md ${isSubscribed
                                            ? 'bg-primary-900 text-white hover:bg-primary-950'
                                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                            }`}
                                    >
                                        <Plus size={16} /> 新增課程 {!isSubscribed && '(Locked)'}
                                    </button>
                                </div>
                                {/* Schedule Table */}
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="text-xs text-gray-400 uppercase border-b border-gray-100"><th className="pb-3">日期/時間</th><th className="pb-3">課程名稱</th><th className="pb-3">老師</th><th className="pb-3 text-right">操作</th></tr>
                                    </thead>
                                    <tbody>
                                        {schedule.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map(s => {
                                            const type = classTypes.find(c => c.id === s.classTypeId);
                                            return (
                                                <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50">
                                                    <td className="py-3">
                                                        <div className="font-bold text-gray-800">{s.date}</div>
                                                        <div className="text-xs text-gray-500">{s.time}</div>
                                                    </td>
                                                    <td className="py-3">
                                                        <span className={`px-2 py-0.5 rounded text-xs ${type?.color} bg-opacity-20 text-gray-800 font-medium`}>
                                                            {type?.name || s.classTypeId}
                                                        </span>
                                                    </td>
                                                    <td className="py-3 text-sm text-gray-600">{s.instructor}</td>
                                                    <td className="py-3 text-right flex justify-end gap-2">
                                                        <button onClick={() => handleEditClass(s)} className="p-1.5 text-gray-400 hover:text-primary-900 bg-gray-100 rounded-lg" title="編輯課程"><Edit size={14} /></button>
                                                        <button onClick={() => deleteClass(s.id)} className="p-1.5 text-gray-400 hover:text-red-500 bg-gray-100 rounded-lg" title="刪除課程"><Trash2 size={14} /></button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* ... [Other tabs remain unchanged] ... */}
                        {activeTab === 'attendance' && (
                            <div className="animate-fade-in">
                                <h2 className="font-bold text-gray-800 mb-6">學員點名系統</h2>
                                <div className="space-y-6">
                                    {schedule.filter(s => s.attendees && s.attendees.length > 0).length === 0 ? (
                                        <p className="text-center text-gray-400">目前沒有預約資料可供點名</p>
                                    ) : (
                                        schedule.filter(s => s.attendees && s.attendees.length > 0).map(cls => {
                                            const type = classTypes.find(c => c.id === cls.classTypeId);
                                            return (
                                                <div key={cls.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                                                    <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-between items-center">
                                                        <div>
                                                            <h3 className="font-bold text-gray-800">{cls.date} {cls.time} - {type?.name}</h3>
                                                            <p className="text-xs text-gray-500">Instructor: {cls.instructor}</p>
                                                        </div>
                                                        <span className="text-xs font-bold bg-white px-2 py-1 rounded border border-gray-200">
                                                            {cls.attendees?.filter(a => a.status === 'checked_in').length}/{cls.attendees?.length} 已到
                                                        </span>
                                                    </div>
                                                    <div className="divide-y divide-gray-50">
                                                        {cls.attendees?.map(attendee => (
                                                            <div key={attendee.userId} className="p-4 flex items-center justify-between">
                                                                <div className="flex items-center gap-3">
                                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs ${attendee.status === 'checked_in' ? 'bg-[#06C755]' : 'bg-gray-300'}`}>
                                                                        {attendee.userName.charAt(0)}
                                                                    </div>
                                                                    <div>
                                                                        <p className="font-bold text-gray-800 text-sm">{attendee.userName}</p>
                                                                        <p className="text-[10px] text-gray-400">ID: {attendee.userId}</p>
                                                                    </div>
                                                                </div>
                                                                {attendee.status === 'checked_in' ? (
                                                                    <span className="text-xs font-bold text-[#06C755] flex items-center gap-1">
                                                                        <CheckSquare size={14} /> 已簽到
                                                                    </span>
                                                                ) : (
                                                                    <button
                                                                        onClick={() => updateClassAttendees(cls.id, attendee.userId, 'checked_in')}
                                                                        className="px-3 py-1.5 bg-primary-900 text-white text-xs font-bold rounded-lg hover:bg-primary-950 transition-colors"
                                                                    >
                                                                        簽到
                                                                    </button>
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Content, Products, Orders tabs omitted for brevity but preserved in component */}
                        {activeTab === 'content' && (
                            <div className="animate-fade-in max-w-5xl mx-auto pb-20">
                                <div className="flex justify-between items-center mb-6 sticky top-0 bg-gray-50/90 backdrop-blur-sm z-20 py-4 border-b border-gray-200">
                                    <h2 className="font-bold text-gray-800 text-2xl">全站內容管理 (CMS)</h2>
                                    <button onClick={handleSaveContent} className="bg-primary-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-primary-950 transition-all shadow-lg hover:shadow-xl transform active:scale-95">
                                        <Save size={18} /> 儲存所有變更
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    {/* Left Column: Structure & Text Editors */}
                                    <div className="lg:col-span-2 space-y-8">

                                        {/* 1. Home Page Section */}
                                        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
                                            <h3 className="font-bold text-gray-800 text-xl mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
                                                <Layout className="text-primary-500" /> 首頁內容 (Home)
                                            </h3>
                                            <div className="space-y-6">
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">主標題 (Hero Title)</label>
                                                    <div className="relative">
                                                        <input
                                                            type="text"
                                                            value={contentForm?.home?.title || ''}
                                                            onChange={e => setContentForm({ ...contentForm, home: { ...contentForm.home, title: e.target.value } })}
                                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-lg font-bold text-gray-800 outline-none focus:ring-2 focus:ring-primary-200 transition-all"
                                                        />
                                                        <Sparkles size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-orange-400 cursor-pointer hover:scale-110 transition-transform" title="AI Rewrite" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">副標題 (Subtitle)</label>
                                                    <textarea
                                                        value={contentForm?.home?.subtitle || ''}
                                                        onChange={e => setContentForm({ ...contentForm, home: { ...contentForm.home, subtitle: e.target.value } })}
                                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:ring-2 focus:ring-primary-200 transition-all resize-none h-24"
                                                    ></textarea>
                                                </div>

                                                {/* Hero Carousel Integrated */}
                                                <div>
                                                    <div className="flex justify-between items-center mb-4">
                                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">輪播圖片 (Carousel)</label>
                                                        <button onClick={handleAddHeroImage} className="text-xs font-bold text-primary-900 flex items-center gap-1 hover:bg-primary-50 px-2 py-1 rounded">
                                                            <Plus size={14} /> 新增
                                                        </button>
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-4">
                                                        {heroImagesInput.map((url, idx) => (
                                                            <div key={idx} className="relative group rounded-xl overflow-hidden aspect-video border border-gray-200 bg-gray-100">
                                                                <img src={url} alt={`Hero ${idx}`} className="w-full h-full object-cover" />
                                                                <button onClick={() => handleRemoveHeroImage(idx)} className="absolute top-2 right-2 bg-white/80 p-1.5 rounded-full text-red-500 hover:bg-white shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <Trash2 size={14} />
                                                                </button>
                                                                <div className="absolute bottom-2 left-2 right-2">
                                                                    <input
                                                                        type="text"
                                                                        value={url}
                                                                        onChange={e => handleHeroImageChange(idx, e.target.value)}
                                                                        className="w-full bg-white/90 backdrop-blur text-[10px] px-2 py-1 rounded border-none outline-none shadow-sm"
                                                                        placeholder="Image URL..."
                                                                    />
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* 2. About Section */}
                                        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
                                            <h3 className="font-bold text-gray-800 text-xl mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
                                                <Users className="text-indigo-500" /> 關於老師 (About)
                                            </h3>
                                            <div className="space-y-6">
                                                <div className="grid md:grid-cols-2 gap-6">
                                                    <div>
                                                        <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">老師姓名</label>
                                                        <input
                                                            type="text"
                                                            value={teacherProfile.name}
                                                            onChange={e => updateTeacherProfile({ ...teacherProfile, name: e.target.value })}
                                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-100"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">頭銜</label>
                                                        <input
                                                            type="text"
                                                            value={teacherProfile.title}
                                                            onChange={e => updateTeacherProfile({ ...teacherProfile, title: e.target.value })}
                                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-100"
                                                        />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">個人簡介 (Bio)</label>
                                                    <textarea
                                                        value={contentForm?.about?.bio || ''}
                                                        onChange={e => setContentForm({ ...contentForm, about: { ...contentForm.about, bio: e.target.value } })}
                                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:ring-2 focus:ring-indigo-100 transition-all resize-none h-32"
                                                    ></textarea>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">教學理念 (Philosophy)</label>
                                                    <textarea
                                                        value={contentForm?.about?.philosophy || ''}
                                                        onChange={e => setContentForm({ ...contentForm, about: { ...contentForm.about, philosophy: e.target.value } })}
                                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:ring-2 focus:ring-indigo-100 transition-all resize-none h-24"
                                                    ></textarea>
                                                </div>
                                            </div>
                                        </div>

                                        {/* 3. Product Page Headers */}
                                        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
                                            <h3 className="font-bold text-gray-800 text-xl mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
                                                <ShoppingBag className="text-green-500" /> 商店設定 (Shop)
                                            </h3>
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">商店頁標題</label>
                                                    <input
                                                        type="text"
                                                        value={contentForm?.shop?.title || ''}
                                                        onChange={e => setContentForm({ ...contentForm, shop: { ...contentForm.shop, title: e.target.value } })}
                                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-green-100"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">商店頁副標</label>
                                                    <input
                                                        type="text"
                                                        value={contentForm?.shop?.subtitle || ''}
                                                        onChange={e => setContentForm({ ...contentForm, shop: { ...contentForm.shop, subtitle: e.target.value } })}
                                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-green-100"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* 4. Contact Section */}
                                        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
                                            <h3 className="font-bold text-gray-800 text-xl mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
                                                <LinkIcon className="text-blue-500" /> 聯絡資訊 (Contact)
                                            </h3>
                                            <div className="space-y-6">
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">聯絡頁引言</label>
                                                    <textarea
                                                        value={contentForm?.contact?.intro || ''}
                                                        onChange={e => setContentForm({ ...contentForm, contact: { ...contentForm.contact, intro: e.target.value } })}
                                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:ring-2 focus:ring-blue-100 transition-all resize-none h-24"
                                                    ></textarea>
                                                </div>
                                                <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-50">
                                                    <h4 className="text-sm font-bold text-blue-900 mb-4">社群連結管理</h4>
                                                    <div className="space-y-3">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 flex justify-center"><i className="fab fa-instagram text-xl text-gray-400"></i></div>
                                                            <input
                                                                type="text"
                                                                placeholder="Instagram URL"
                                                                value={contentForm?.contact?.socialLinks?.instagram || ''}
                                                                onChange={e => setContentForm({ ...contentForm, contact: { ...contentForm.contact, socialLinks: { ...contentForm.contact.socialLinks, instagram: e.target.value } } })}
                                                                className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-blue-100"
                                                            />
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 flex justify-center"><i className="fab fa-facebook text-xl text-gray-400"></i></div>
                                                            <input
                                                                type="text"
                                                                placeholder="Facebook URL"
                                                                value={contentForm?.contact?.socialLinks?.facebook || ''}
                                                                onChange={e => setContentForm({ ...contentForm, contact: { ...contentForm.contact, socialLinks: { ...contentForm.contact.socialLinks, facebook: e.target.value } } })}
                                                                className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-blue-100"
                                                            />
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 flex justify-center"><i className="fab fa-line text-xl text-gray-400"></i></div>
                                                            <input
                                                                type="text"
                                                                placeholder="LINE Link"
                                                                value={contentForm?.contact?.socialLinks?.line || ''}
                                                                onChange={e => setContentForm({ ...contentForm, contact: { ...contentForm.contact, socialLinks: { ...contentForm.contact.socialLinks, line: e.target.value } } })}
                                                                className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-blue-100"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                    </div>

                                    {/* Right Column: AI & Media Tools */}
                                    <div className="space-y-8">

                                        {/* AI Portrait Lab (Condensed) */}
                                        <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm sticky top-24">
                                            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2 text-lg">
                                                <Wand2 style={{ color: currentTheme.colors.aiPortrait || 'var(--color-primary)' }} /> AI 形象照
                                            </h3>
                                            <div className="aspect-square rounded-2xl bg-gray-100 mb-4 overflow-hidden relative group">
                                                <img src={teacherImageInput} alt="Teacher" className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <button onClick={() => document.getElementById('teacher-img-upload')?.click()} className="text-white text-xs font-bold border border-white px-3 py-1.5 rounded-full hover:bg-white hover:text-black transition-colors">更換圖片</button>
                                                </div>
                                            </div>
                                            <button
                                                onClick={handleGenerateTeacherImage}
                                                disabled={isGeneratingImage}
                                                className="w-full py-2 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
                                                style={{
                                                    backgroundColor: `${currentTheme.colors.aiPortrait || 'var(--color-primary)'}15`,
                                                    color: currentTheme.colors.aiPortrait || 'var(--color-primary)'
                                                }}
                                            >
                                                {isGeneratingImage ? <span className="animate-spin">✨</span> : <Sparkles size={14} />}
                                                AI 自動生成形象
                                            </button>
                                        </div>

                                        {/* AI Copywriting */}
                                        <div
                                            className="rounded-[2rem] p-6 text-white shadow-lg transition-all duration-500"
                                            style={{
                                                background: `linear-gradient(135deg, ${currentTheme.colors.primary}EE, ${currentTheme.colors.primary})`,
                                                backdropFilter: 'blur(10px)'
                                            }}
                                        >
                                            <h3 className="text-lg font-bold mb-2 flex items-center gap-2"><Hash size={18} style={{ color: currentTheme.colors.aiPersona || 'var(--color-accent)' }} /> 品牌人設 AI</h3>
                                            <p className="text-[10px] text-gray-400 mb-4">輸入關鍵字，一鍵生成全站文案風格。</p>
                                            <div className="space-y-3">
                                                <input
                                                    type="text"
                                                    className="w-full bg-white/80 border border-white/20 rounded-xl px-3 py-2 text-xs text-black placeholder:text-gray-500 outline-none focus:bg-white transition-all"
                                                    placeholder="#瑜珈 #療癒 #力量"
                                                    value={personaTagsInput}
                                                    onChange={e => setPersonaTagsInput(e.target.value)}
                                                />
                                                <button
                                                    onClick={handleGeneratePersona}
                                                    disabled={isGenerating}
                                                    className="w-full py-2 rounded-xl text-xs font-bold transition-all hover:brightness-110 active:scale-[0.98]"
                                                    style={{
                                                        backgroundColor: currentTheme.colors.aiPersona || 'var(--color-accent)',
                                                        color: '#000'
                                                    }}
                                                >
                                                    {isGenerating ? 'AI 運算中...' : '生成全站文案'}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Color Theme */}
                                        <div className="bg-white border border-gray-200 rounded-[2rem] p-6 shadow-sm">
                                            <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center justify-between">
                                                <div className="flex items-center gap-2"><Palette size={18} className="text-primary-500" /> 品牌色彩設計</div>
                                                <span className="text-[10px] bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full uppercase tracking-tighter">Pro 特權</span>
                                            </h3>

                                            {/* Preview & Individual Color Pickers */}
                                            <div className="space-y-4 mb-6">
                                                <div className="grid grid-cols-5 gap-3">
                                                    {[
                                                        { key: 'primary', label: '主色' },
                                                        { key: 'secondary', label: '次色' },
                                                        { key: 'accent', label: '強調' },
                                                        { key: 'text', label: '文字' },
                                                        { key: 'bg', label: '背景' },
                                                        { key: 'aiPortrait', label: '形象照' },
                                                        { key: 'aiPersona', label: '人設色' }
                                                    ].map((c) => (
                                                        <div key={c.key} className="text-center">
                                                            <div className="relative group">
                                                                <input
                                                                    type="color"
                                                                    value={(currentTheme.colors as any)[c.key]}
                                                                    onChange={(e) => updateThemeColors({ ...currentTheme.colors, [c.key]: e.target.value })}
                                                                    className="w-full aspect-square rounded-xl cursor-pointer border-2 border-gray-100 group-hover:border-primary-300 transition-all opacity-0 absolute inset-0 z-10"
                                                                />
                                                                <div className="w-full aspect-square rounded-xl border-2 border-gray-50 shadow-inner" style={{ backgroundColor: (currentTheme.colors as any)[c.key] }}></div>
                                                            </div>
                                                            <p className="text-[10px] text-gray-400 mt-1 font-bold">{c.label}</p>
                                                        </div>
                                                    ))}
                                                </div>

                                                {currentTheme.id === 'manual' && (
                                                    <button
                                                        onClick={() => {
                                                            const name = prompt('請為新配色命名:', `我的配色 ${siteSettings.customThemes.length + 1}`);
                                                            if (name) {
                                                                saveCustomTheme({ id: `custom_${Date.now()}`, name, colors: currentTheme.colors });
                                                                notify('success', '配色已儲存至您的私人配置庫！');
                                                            }
                                                        }}
                                                        className="w-full py-3 bg-primary-900 text-white rounded-2xl text-xs font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2 animate-pulse"
                                                    >
                                                        <Save size={14} /> 儲存為我的標準色
                                                    </button>
                                                )}
                                            </div>

                                            <div className="border-t border-dashed border-gray-100 my-6"></div>

                                            {/* Theme Library */}
                                            <div className="space-y-4">
                                                <div>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">系統預設配色</p>
                                                    <div className="grid grid-cols-5 gap-2">
                                                        {Object.values(THEMES).map((theme) => (
                                                            <button
                                                                key={theme.id}
                                                                onClick={() => updateTheme(theme.id)}
                                                                className={`aspect-square rounded-xl border-2 flex items-center justify-center transition-all ${currentTheme.id === theme.id ? 'border-primary-500 scale-105 shadow-sm' : 'border-transparent bg-gray-50'}`}
                                                                style={{ backgroundColor: theme.colors.bg }}
                                                                title={theme.name}
                                                            >
                                                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.primary }}></div>
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>

                                                {siteSettings.customThemes.length > 0 && (
                                                    <div>
                                                        <p className="text-[10px] font-bold text-primary-600 uppercase tracking-widest mb-3">我的自定義配色 ({siteSettings.customThemes.length})</p>
                                                        <div className="grid grid-cols-5 gap-2">
                                                            {siteSettings.customThemes.map((theme) => (
                                                                <div key={theme.id} className="relative group">
                                                                    <button
                                                                        onClick={() => updateTheme(theme.id)}
                                                                        className={`w-full aspect-square rounded-xl border-2 flex items-center justify-center transition-all ${currentTheme.id === theme.id ? 'border-primary-500 scale-105 shadow-sm' : 'border-transparent bg-gray-50'}`}
                                                                        style={{ backgroundColor: theme.colors.bg }}
                                                                        title={theme.name}
                                                                    >
                                                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.primary }}></div>
                                                                    </button>
                                                                    <button
                                                                        onClick={(e) => { e.stopPropagation(); deleteCustomTheme(theme.id); }}
                                                                        className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                                                    >
                                                                        <X size={8} />
                                                                    </button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Media Library Widget */}
                                        <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">
                                            <h3 className="font-bold text-gray-800 mb-4 text-sm">媒體庫快選</h3>
                                            <div className="grid grid-cols-3 gap-2">
                                                {[1, 2, 3, 4, 5, 6].map((i) => (
                                                    <div key={i} className="aspect-square bg-gray-100 rounded-lg hover:opacity-80 cursor-pointer">
                                                        <img src={`https://source.unsplash.com/random/200x200?yoga,${i}`} alt="media" className="w-full h-full object-cover rounded-lg" />
                                                    </div>
                                                ))}
                                            </div>
                                            <button className="w-full mt-4 text-xs font-bold text-gray-500 hover:text-gray-800">開啟完整媒體庫</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'inquiries' && (
                            <div className="animate-fade-in max-w-4xl mx-auto">
                                <h2 className="font-bold text-gray-800 text-2xl mb-6 flex items-center gap-2">
                                    <LinkIcon className="text-primary-500" /> 此頁客戶邀約 (Client Inquiries)
                                </h2>

                                <div className="space-y-4">
                                    {inquiries.length === 0 ? (
                                        <div className="text-center py-12 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                                            <p className="text-gray-400">目前尚無新的客戶邀約</p>
                                        </div>
                                    ) : (
                                        inquiries.map(inq => (
                                            <div key={inq.id} className={`bg-white border rounded-2xl p-6 shadow-sm transition-all ${inq.status === 'new' ? 'border-primary-500 ring-1 ring-primary-100' : 'border-gray-200 opacity-80'}`}>
                                                <div className="flex justify-between items-start mb-4">
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <h3 className="font-bold text-gray-900">{inq.name}</h3>
                                                            {inq.status === 'new' && <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">New</span>}
                                                            <span className="bg-gray-100 text-gray-600 text-[10px] px-2 py-0.5 rounded-full uppercase">{inq.type}</span>
                                                        </div>
                                                        <div className="text-sm text-gray-500 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                                                            <a href={`mailto:${inq.email}`} className="hover:text-primary-900 hover:underline">{inq.email}</a>
                                                            {inq.phone && <span className="hidden sm:inline text-gray-300">|</span>}
                                                            {inq.phone && <a href={`tel:${inq.phone}`} className="hover:text-primary-900 hover:underline">{inq.phone}</a>}
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-xs text-gray-400">{new Date(inq.date).toLocaleDateString()}</p>
                                                        {inq.status !== 'replied' && (
                                                            <button
                                                                onClick={() => updateInquiryStatus(inq.id, 'replied')}
                                                                className="mt-2 text-xs font-bold text-primary-900 border border-primary-200 px-3 py-1 rounded-lg hover:bg-primary-50 transition-colors"
                                                            >
                                                                標記已回覆
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="bg-gray-50 p-4 rounded-xl text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                                                    {inq.message}
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'subscription' && (
                            <div className="animate-fade-in space-y-12">
                                {/* Teacher Subscription Plan Section */}
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-6">
                                        <Sparkles className="text-primary-500" /> 我的訂閱方案 (My Plan)
                                    </h2>
                                    <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm flex flex-col md:flex-row gap-8 items-center">
                                        <div className="flex-1 space-y-4">
                                            <div className="inline-block px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-bold uppercase tracking-wider">
                                                Active Plan
                                            </div>
                                            <h3 className="text-3xl font-bold text-gray-900">
                                                {isSubscribed ? 'AuraYoga Pro 專業版' : '免費體驗版 (Free)'}
                                            </h3>
                                            <p className="text-gray-500">
                                                {isSubscribed ? (
                                                    <>下次扣款日：<span className="font-bold text-gray-800">2026/03/01</span></>
                                                ) : (
                                                    <span className="text-orange-500 font-bold">尚未訂閱方案</span>
                                                )}
                                            </p>
                                            <div className="flex gap-4 pt-2">
                                                <button className="text-sm font-bold text-primary-900 hover:underline">管理付款方式</button>
                                                <button className="text-sm font-bold text-gray-400 hover:text-gray-600">變更方案</button>
                                            </div>
                                        </div>

                                        {/* Plan Features / Stats */}
                                        <div className="w-full md:w-auto flex gap-4">
                                            <div className="bg-gray-50 rounded-2xl p-4 min-w-[120px] text-center">
                                                <div className="text-xs text-gray-400 font-bold mb-1">學員上限</div>
                                                <div className="text-xl font-bold text-gray-800">無限</div>
                                            </div>
                                            <div className="bg-gray-50 rounded-2xl p-4 min-w-[120px] text-center">
                                                <div className="text-xs text-gray-400 font-bold mb-1">AI 點數</div>
                                                <div className="text-xl font-bold text-gray-800">{isSubscribed ? '500/月' : '0'}</div>
                                            </div>
                                            <div className="bg-primary-50 border border-primary-100 rounded-2xl p-4 min-w-[120px] text-center">
                                                <div className="text-xs text-primary-600 font-bold mb-1">基本優惠</div>
                                                <div className="text-xl font-bold text-primary-900">{isSubscribed ? '95折' : '-'}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t border-gray-100"></div>

                                {/* Referral Hub Section (Migrated) */}
                                <div>
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                                <Trophy className="text-yellow-500" size={24} /> 推薦計畫 (Referral Program)
                                            </h3>
                                            <p className="text-sm text-gray-500 mt-1">邀請<span className="font-bold text-primary-900 mx-1">師資夥伴</span>加入 AuraYoga，解鎖您的好康優惠。</p>
                                        </div>
                                        <div className="flex bg-primary-50 rounded-2xl p-4 border border-primary-100 items-center gap-4">
                                            <div className="text-center">
                                                <p className="text-[10px] text-primary-600 font-bold uppercase tracking-wider">目前推薦數</p>
                                                <p className="text-2xl font-bold text-primary-900">{user.annualReferralCount || 0}</p>
                                            </div>
                                            <div className="w-px h-8 bg-primary-100"></div>
                                            <div className="text-center">
                                                <p className="text-[10px] text-primary-600 font-bold uppercase tracking-wider">次年折扣</p>
                                                <p className="text-2xl font-bold text-primary-900">
                                                    {(user.annualReferralCount || 0) >= 400 ? '65折' : (user.annualReferralCount || 0) >= 200 ? '75折' : (user.annualReferralCount || 0) >= 50 ? '85折' : '原價'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Referral Link Card */}
                                    <div className="bg-gradient-to-br from-primary-900 to-primary-800 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden mb-8">
                                        {!isSubscribed && (
                                            <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-6">
                                                <Share2 size={48} className="text-gray-500 mb-4" />
                                                <h3 className="text-xl font-bold text-white mb-2">訂閱即可解鎖推薦權限</h3>
                                                <p className="text-gray-400 text-sm mb-6">開始建立您的師資網絡，享受續約折扣與被動收入。</p>
                                                <button onClick={() => setIsSubscribed(true)} className="bg-white text-primary-900 px-6 py-2 rounded-xl font-bold text-sm hover:bg-primary-50">立即啟用 (Demo)</button>
                                            </div>
                                        )}
                                        <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12">
                                            <LinkIcon size={120} />
                                        </div>
                                        <div className="relative z-10">
                                            <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                                                <Share2 size={20} /> 您的專屬推廣連結
                                            </h3>
                                            <p className="text-primary-100 text-sm mb-6 max-w-md">
                                                將此連結分享給您的學員或<span className="font-bold text-white mx-1">師資夥伴</span>。當他們完成註冊後，系統將自動將其歸聯至您的推薦清單中。
                                            </p>
                                            <div className="flex gap-2">
                                                <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl px-4 py-3 font-mono text-sm border border-white/20 truncate">
                                                    {`${window.location.origin}/?ref=${user.id}`}
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(`${window.location.origin}/?ref=${user.id}`);
                                                        notify('success', '連結已複製到剪貼簿！');
                                                    }}
                                                    className="bg-white text-primary-900 px-6 py-3 rounded-2xl font-bold hover:bg-primary-50 transition-all flex items-center gap-2 active:scale-95 shadow-lg"
                                                >
                                                    <Copy size={18} /> 複製
                                                </button>
                                            </div>

                                            {/* Homepage Link Toggle */}
                                            <div className="mt-6 flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                                                <label className="flex items-center gap-3 cursor-pointer w-full">
                                                    <div className="relative inline-flex items-center cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            className="sr-only peer"
                                                            checked={siteSettings?.showReferralLink}
                                                            onChange={(e) => updateSiteSettings({ ...siteSettings, showReferralLink: e.target.checked })}
                                                        />
                                                        <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                                    </div>
                                                    <span className="text-sm font-bold text-white">啟動首頁「AuraYoga 你的品牌規劃師」推廣連結 {siteSettings?.showReferralLink && <span className="text-green-400 text-xs ml-1">(已啟動)</span>}</span>
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Achievement Milestones (Progressive Tiered Rewards) */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {[
                                            {
                                                count: 50,
                                                label: '初級夥伴',
                                                rewards: ['會員延長二個月共14個月', '會員續訂享 85 折優惠'],
                                                color: 'from-blue-400 to-blue-500'
                                            },
                                            {
                                                count: 200,
                                                label: '中級夥伴',
                                                rewards: ['會員延長一年24個月', '續訂享 75 折優惠'],
                                                color: 'from-indigo-400 to-indigo-500'
                                            },
                                            {
                                                count: 400,
                                                label: '鑽石夥伴',
                                                rewards: ['會員資格延長5年，共72個月', '永久5折優惠'],
                                                color: 'from-purple-400 to-pink-500'
                                            }
                                        ].map((milestone, idx) => {
                                            const referralCount = user.annualReferralCount || 0;
                                            const progress = Math.min((referralCount / milestone.count) * 100, 100);
                                            const isUnlocked = referralCount >= milestone.count;

                                            return (
                                                <div key={idx} className={`bg-white border rounded-[2rem] p-6 shadow-sm relative overflow-hidden flex flex-col ${isUnlocked ? 'border-primary-100' : 'border-gray-100 opacity-60'}`}>
                                                    {isUnlocked && <div className="absolute top-4 right-4 text-primary-900"><CheckCircle size={20} /></div>}
                                                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${milestone.color} mb-4 flex items-center justify-center shadow-md`}>
                                                        <Gift size={24} className={idx === 1 ? 'text-white' : 'text-primary-900'} />
                                                    </div>
                                                    <h4 className="font-bold text-gray-800 mb-2">{milestone.label} ({milestone.count}人)</h4>

                                                    {/* Rewards Section - Only show if unlocked */}
                                                    <div className="space-y-1 mb-4 min-h-[40px]">
                                                        {isUnlocked ? (
                                                            milestone.rewards.map((reward, rIdx) => (
                                                                <p key={rIdx} className="text-[11px] text-gray-600 font-bold flex items-center gap-1.5">
                                                                    <Sparkles size={10} className="text-yellow-500" /> {reward}
                                                                </p>
                                                            ))
                                                        ) : (
                                                            <div className="flex flex-col gap-1">
                                                                <div className="h-3 w-3/4 bg-gray-100 rounded animate-pulse"></div>
                                                                <div className="h-3 w-1/2 bg-gray-100 rounded animate-pulse delay-75"></div>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="mt-auto">
                                                        <div className="flex justify-between text-[10px] mb-1.5">
                                                            <span className="font-bold text-gray-500">進度</span>
                                                            <span className="text-primary-900 font-bold">{referralCount} / {milestone.count}</span>
                                                        </div>
                                                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                                            <div
                                                                className={`h-full transition-all duration-1000 ${isUnlocked ? 'bg-primary-900' : 'bg-primary-400'}`}
                                                                style={{ width: `${progress}%` }}
                                                            ></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Recent Referrals Table */}
                                    <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm">
                                        <h3 className="font-bold text-gray-800 mb-6">最近加入的師資夥伴</h3>
                                        {users.filter(u => u.referredBy === user.id).length === 0 ? (
                                            <div className="text-center py-12">
                                                <div className="text-gray-200 mb-4 flex justify-center"><Users size={48} /></div>
                                                <p className="text-gray-400 text-sm font-medium">目前尚無推薦對象，開始分享您的連結吧！</p>
                                            </div>
                                        ) : (
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-left">
                                                    <thead>
                                                        <tr className="text-[10px] text-gray-400 uppercase tracking-widest border-b border-gray-50">
                                                            <th className="pb-4">師資夥伴名稱</th>
                                                            <th className="pb-4 text-right">狀態</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="text-xs">
                                                        {users.filter(u => u.referredBy === user.id).map(s => (
                                                            <tr key={s.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                                                                <td className="py-4">
                                                                    <div className="flex items-center gap-3">
                                                                        <div className="w-8 h-8 rounded-full border border-gray-100 bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-400 overflow-hidden">
                                                                            {s.avatar ? <img src={s.avatar} alt={s.name} className="w-full h-full object-cover" /> : s.name.charAt(0)}
                                                                        </div>
                                                                        <span className="font-bold text-gray-800">{s.name}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="py-4 text-right">
                                                                    <span className="bg-green-50 text-green-600 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider">JOINED</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                    </div>

                                    {/* Pro Tip / Surprise Note */}
                                    <div className="bg-primary-50 border border-primary-100 rounded-2xl p-6 flex items-start gap-4">
                                        <div className="bg-white p-2.5 rounded-xl shadow-sm"><Sparkles size={18} className="text-primary-900" /></div>
                                        <div>
                                            <h4 className="text-sm font-bold text-primary-900 mb-1">關於「驚喜式」成就引擎</h4>
                                            <p className="text-[11px] text-primary-600 leading-relaxed">
                                                這不是一項促銷活動，而是我們對「頂尖導師」的最誠摯回饋。當您帶領老師夥伴們加入 AuraYoga 系統時，
                                                我們將為您降低龐大的系統運作成本，讓您能專注在課程與品牌的長線經營。
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'insights' && (
                            <div className="animate-fade-in space-y-8 relative">
                                {!isSubscribed && <LockedFeatureOverlay title="AI 智能排課洞察" description="升級至 Pro 方案，讓 AI 根據全球數據為您提供最佳課程安排建議，提升 30% 以上的課程預約率。" />}
                                <div className={`flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${!isSubscribed ? 'blur-sm opacity-50 pointer-events-none select-none' : ''}`}>
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                                            <Lightbulb className="text-yellow-500" /> AI 智能排課洞察 (Smart Scheduling)
                                        </h2>
                                        <p className="text-sm text-gray-500">基於報名數據與全球趨勢，為您的課程安排提供科學建議。</p>
                                    </div>
                                    <div className="flex bg-indigo-50 rounded-2xl p-4 border border-indigo-100 items-center gap-4">
                                        <div className="text-center">
                                            <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">預約轉換率</p>
                                            <p className="text-2xl font-bold text-indigo-900">72.4%</p>
                                        </div>
                                        <div className="w-px h-8 bg-indigo-100"></div>
                                        <div className="text-center">
                                            <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">成長潛力</p>
                                            <p className="text-2xl font-bold text-green-600">+18%</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Insight Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {generateInsights().map((insight) => (
                                        <div key={insight.id} className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm hover:shadow-md transition-all flex flex-col group h-full">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className={`p-3 rounded-2xl ${insight.type === 'popular' ? 'bg-orange-50 text-orange-500' :
                                                    insight.type === 'underrated' ? 'bg-blue-50 text-blue-500' :
                                                        'bg-green-50 text-green-500'
                                                    }`}>
                                                    {insight.type === 'popular' ? <TrendingUp size={24} /> :
                                                        insight.type === 'underrated' ? <AlertCircle size={24} /> :
                                                            <Sparkle size={24} />}
                                                </div>
                                                <div className="flex flex-col items-end">
                                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter ${insight.impact === 'high' ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-400'
                                                        }`}>
                                                        {insight.impact} IMPACT
                                                    </span>
                                                    <div className="mt-1 text-xs font-bold text-primary-900">Score: {insight.score}</div>
                                                </div>
                                            </div>

                                            <h3 className="text-lg font-bold text-gray-800 mb-2">{insight.title}</h3>
                                            <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-1">{insight.advice}</p>

                                            <button className="w-full py-3 bg-gray-50 text-primary-900 rounded-xl text-xs font-bold hover:bg-primary-900 hover:text-white transition-all flex items-center justify-center gap-2">
                                                {insight.actionLabel} <ArrowRight size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                {/* Strategic Heatmap Placeholder */}
                                <div className="bg-gradient-to-br from-indigo-900 to-primary-900 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12">
                                        <TrendingUp size={120} />
                                    </div>
                                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                        <div>
                                            <h3 className="text-xl font-bold mb-4">最佳時段建議排行榜 (Next Week)</h3>
                                            <div className="space-y-3">
                                                {[
                                                    { rank: 1, time: "週六 10:30 AM", type: "Hatha Yoga", hot: true },
                                                    { rank: 2, time: "週二 07:15 PM", type: "Flow Yoga", hot: true },
                                                    { rank: 3, time: "週五 08:00 AM", type: "Meditation", hot: false }
                                                ].map((item, idx) => (
                                                    <div key={idx} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex justify-between items-center border border-white/10">
                                                        <div className="flex items-center gap-3">
                                                            <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold">{item.rank}</span>
                                                            <div>
                                                                <p className="text-sm font-bold">{item.time}</p>
                                                                <p className="text-[10px] text-primary-200">{item.type}</p>
                                                            </div>
                                                        </div>
                                                        {item.hot && <span className="bg-orange-500 text-[9px] font-bold px-2 py-0.5 rounded-full animate-pulse">HOT</span>}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                                            <p className="text-sm font-light leading-relaxed mb-4 text-primary-50">
                                                "根據 AI 預測模型，您的學員群體更傾向於「晚間釋壓」與「週末深度能量」類型的課程。
                                                目前的平日下午時段報名轉化率較低，建議將該時段改為「私教預定」或「微課專題」。"
                                            </p>
                                            <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                                                <div className="h-full w-3/4 bg-accent-pink rounded-full transition-all duration-1000" style={{ width: '75%' }}></div>
                                            </div>
                                            <p className="text-[10px] text-white/40 mt-2 text-right">建議執行度：75%</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'billing' && (
                            <div className="animate-fade-in space-y-8">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                                            <BarChart2 className="text-primary-600" /> 營收與帳單分析 (Revenue Analytics)
                                        </h2>
                                        <p className="text-sm text-gray-500">追蹤訂閱收入、MRR 趨勢與用戶續約率。</p>
                                    </div>
                                    <div className="flex bg-green-50 rounded-2xl p-4 border border-green-100 items-center gap-4">
                                        <div className="text-center">
                                            <p className="text-[10px] text-green-600 font-bold uppercase tracking-wider">總營收 (Cash)</p>
                                            <p className="text-2xl font-bold text-green-900">
                                                NT$ {orders.reduce((acc, order) => acc + order.totalAmount, 0).toLocaleString()}
                                            </p>
                                        </div>
                                        <div className="w-px h-8 bg-green-100"></div>
                                        <div className="text-center">
                                            <p className="text-[10px] text-green-600 font-bold uppercase tracking-wider">課程產值 (Value)</p>
                                            <p className="text-2xl font-bold text-green-900">
                                                NT$ {schedule.reduce((acc, cls) => acc + ((cls.price || 500) * (cls.attendees?.length || 0)), 0).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Revenue Overview Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl"><Users size={24} /></div>
                                            <span className="text-[10px] font-bold text-green-500">+12% vs last mo</span>
                                        </div>
                                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">付費會員總數</h3>
                                        <p className="text-2xl font-bold text-gray-800">{users.filter(u => u.activePlan).length} 位</p>
                                    </div>
                                    <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="p-3 bg-purple-50 text-purple-500 rounded-2xl"><TrendingUp size={24} /></div>
                                            <span className="text-[10px] font-bold text-green-500">會員省下</span>
                                        </div>
                                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">本月折扣優惠總額</h3>
                                        <p className="text-2xl font-bold text-gray-800">
                                            NT$ {orders.reduce((acc, order) => acc + (order.discountApplied || 0), 0).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="p-3 bg-orange-50 text-orange-500 rounded-2xl"><PieChart size={24} /></div>
                                            <span className="text-[10px] font-bold text-red-500">-2% churn</span>
                                        </div>
                                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">平均每學員價值 (LTV)</h3>
                                        <p className="text-2xl font-bold text-gray-800">NT$ 18,500</p>
                                    </div>
                                </div>

                                {/* Discount & Promotion Settings */}
                                <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm">
                                    <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                                        <Gift className="text-primary-500" /> 行銷與折扣設定 (Promotions)
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                                            <div>
                                                <h4 className="font-bold text-gray-800">新客首購優惠 (New Member)</h4>
                                                <p className="text-xs text-gray-500 mt-1">首次註冊購買方案享 9 折</p>
                                            </div>
                                            <div className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                                            <div>
                                                <h4 className="font-bold text-gray-800">舊生續約回饋 (Renewal)</h4>
                                                <p className="text-xs text-gray-500 mt-1">方案到期前續約享 95 折</p>
                                            </div>
                                            <div className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* ... Billing History & Recent Subs remains similar or can be updated later ... */}
                            </div>
                        )}

                        {activeTab === 'students' && (
                            <div className="animate-fade-in">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="font-bold text-gray-800">學員管理 (Member CRM)</h2>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            placeholder="搜尋 LINE 暱稱..."
                                            className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-100"
                                            value={searchTerm}
                                            onChange={e => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="bg-gray-50 text-xs text-gray-400 uppercase border-b border-gray-100">
                                                <th className="py-4 pl-6">會員 (LINE)</th>
                                                <th className="py-4">角色</th>
                                                <th className="py-4">總消費 (LTV)</th>
                                                <th className="py-4">目前方案/點數</th>
                                                <th className="py-4 text-right pr-6">操作</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50">
                                            {users.filter(u => (u.name || '').toLowerCase().includes((searchTerm || '').toLowerCase())).map(u => (
                                                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="py-4 pl-6">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border border-gray-100">
                                                                {u.avatar ? <img src={u.avatar} alt={u.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold">{(u.name || 'U').charAt(0)}</div>}
                                                            </div>
                                                            <div>
                                                                <p className="font-bold text-gray-800 text-sm">{u.name}</p>
                                                                <p className="text-[10px] text-green-600 flex items-center gap-1">
                                                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> LINE 已綁定
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-4">
                                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>
                                                            {u.role.toUpperCase()}
                                                        </span>
                                                    </td>
                                                    <td className="py-4">
                                                        <p className="font-bold text-gray-900">NT$ {(u.totalSpent || 0).toLocaleString()}</p>
                                                    </td>
                                                    <td className="py-4">
                                                        {u.activePlan ? (
                                                            <div>
                                                                <p className="text-xs font-bold text-primary-900">{u.activePlan === 'p3' ? '半年特惠' : '月費方案'}</p>
                                                                <p className="text-[10px] text-gray-400">至 {u.subscriptionEndDate?.split('T')[0]}</p>
                                                            </div>
                                                        ) : (
                                                            <p className="text-xs text-gray-500">{u.credits} 點</p>
                                                        )}
                                                    </td>
                                                    <td className="py-4 pr-6 text-right">
                                                        <button
                                                            onClick={() => {
                                                                setSelectedStudent(u);
                                                                setShowStudentModal(true);
                                                            }}
                                                            className="text-xs font-bold text-primary-900 hover:underline"
                                                        >
                                                            查看詳情
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {activeTab === 'products' && (
                            <div className="animate-fade-in">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="font-bold text-gray-800">產品列表</h2>
                                    <button onClick={handleAddProductClick} className="bg-primary-900 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-primary-950 transition-colors shadow-md">
                                        <Plus size={16} /> 上架商品
                                    </button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="text-xs text-gray-400 uppercase border-b border-gray-100">
                                                <th className="pb-3 pl-2">圖片</th>
                                                <th className="pb-3">名稱</th>
                                                <th className="pb-3">價格</th>
                                                <th className="pb-3">庫存</th>
                                                <th className="pb-3">狀態</th>
                                                <th className="pb-3 text-right pr-2">操作</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-sm">
                                            {products.map(p => (
                                                <tr key={p.id} className="group hover:bg-gray-50 transition-colors border-b border-gray-50">
                                                    <td className="py-3 pl-2">
                                                        <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden"><img src={p.image} className="w-full h-full object-cover" alt={p.name} title={p.name} /></div>
                                                    </td>
                                                    <td className="py-3 font-medium text-gray-800">{p.name}</td>
                                                    <td className="py-3">NT$ {p.price}</td>
                                                    <td className="py-3">{p.stock}</td>
                                                    <td className="py-3">
                                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${p.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                                            {p.status}
                                                        </span>
                                                    </td>
                                                    <td className="py-3 pr-2 text-right flex justify-end gap-2">
                                                        <button onClick={() => handleEditProduct(p)} className="p-1.5 text-gray-400 hover:text-primary-900 bg-gray-100 rounded-lg" title="編輯產品"><Edit size={14} /></button>
                                                        <button onClick={() => deleteProduct(p.id)} className="p-1.5 text-gray-400 hover:text-red-500 bg-gray-100 rounded-lg" title="刪除產品"><Trash2 size={14} /></button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                        {activeTab === 'orders' && (
                            <div className="animate-fade-in">
                                <h2 className="font-bold text-gray-800 mb-6">訂單管理</h2>
                                <div className="space-y-4">
                                    {orders.length === 0 ? <p className="text-gray-400 text-center py-10">尚無訂單</p> : orders.map(order => (
                                        <div key={order.id} className="border border-gray-100 rounded-2xl p-4 hover:border-primary-200 transition-colors">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <div className="font-bold text-primary-900 text-sm">{order.id}</div>
                                                    <div className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleString()}</div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <select
                                                        value={order.status}
                                                        onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                                                        className="text-xs border border-gray-200 rounded-lg p-1 bg-white"
                                                        aria-label="訂單狀態"
                                                    >
                                                        <option value="paid">已付款</option>
                                                        <option value="shipped">已出貨</option>
                                                        <option value="completed">已完成</option>
                                                        <option value="cancelled">已取消</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="bg-gray-50 p-3 rounded-xl mb-2">
                                                {order.items.map((item, i) => (
                                                    <div key={i} className="flex justify-between text-xs mb-1">
                                                        <span>{item.productName} x {item.quantity}</span>
                                                        <span>${item.price * item.quantity}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="flex justify-between items-center text-sm font-bold text-gray-800">
                                                <span>收件人: {order.shippingAddress?.recipient}</span>
                                                <span>總計: ${order.totalAmount}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'inquiries' && (
                            <div className="animate-fade-in">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="font-bold text-gray-800">客戶邀約管理 (Inquiries)</h2>
                                    <div className="text-xs text-gray-400">
                                        共 {inquiries.length} 筆邀約
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {inquiries.length === 0 ? (
                                        <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 italic text-gray-400">
                                            目前尚無邀約訊息
                                        </div>
                                    ) : (
                                        inquiries.map(inquiry => (
                                            <div key={inquiry.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group">
                                                <div className="flex flex-col md:flex-row justify-between gap-4">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-3 mb-2">
                                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase ${inquiry.status === 'new' ? 'bg-blue-100 text-blue-600' :
                                                                inquiry.status === 'contacted' ? 'bg-orange-100 text-orange-600' :
                                                                    'bg-gray-100 text-gray-500'
                                                                }`}>
                                                                {inquiry.status === 'new' ? '新邀約' : inquiry.status === 'contacted' ? '已聯繫' : '已完成'}
                                                            </span>
                                                            <span className="text-xs text-gray-400">{new Date(inquiry.createdAt).toLocaleString()}</span>
                                                        </div>
                                                        <h3 className="text-lg font-bold text-gray-800 mb-1">{inquiry.name}</h3>
                                                        <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                                                            <span className="flex items-center gap-1.5"><Instagram size={14} className="text-pink-500" /> {inquiry.instagram || '未提供'}</span>
                                                            <span className="flex items-center gap-1.5"><MessageCircle size={14} className="text-green-500" /> {inquiry.line || '未提供'}</span>
                                                            <span className="flex items-center gap-1.5"><Mail size={14} className="text-blue-600" /> {inquiry.email}</span>
                                                        </div>
                                                        <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600 italic border-l-4 border-primary-200">
                                                            "{inquiry.subject}"
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-col gap-2 justify-center border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 w-full md:w-48">
                                                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">快速聯繫</div>
                                                        <div className="flex gap-2 mb-4">
                                                            <a href={`mailto:${inquiry.email}`} className="flex-1 p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors flex justify-center text-gray-600" title="Email"><Mail size={16} /></a>
                                                            <a href={`https://line.me/ti/p/~${inquiry.line}`} target="_blank" rel="noopener noreferrer" className="flex-1 p-2 bg-green-50 rounded-lg hover:bg-green-100 transition-colors flex justify-center text-green-600" title="LINE"><MessageCircle size={16} /></a>
                                                        </div>

                                                        <button
                                                            onClick={() => updateInquiryStatus(inquiry.id, inquiry.status === 'new' ? 'contacted' : 'resolved')}
                                                            className="w-full py-2 bg-primary-900 text-white rounded-xl text-xs font-bold hover:bg-primary-950 transition-all shadow-sm"
                                                        >
                                                            {inquiry.status === 'new' ? '標記為已聯繫' : '完成結案'}
                                                        </button>

                                                        <button
                                                            onClick={() => {
                                                                if (confirm('確定要刪除這筆邀約嗎？')) deleteInquiry(inquiry.id);
                                                            }}
                                                            className="w-full py-2 text-red-500 hover:bg-red-50 rounded-xl text-[10px] font-bold transition-all"
                                                        >
                                                            刪除紀錄
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}


                        {/* --- ADD/EDIT CLASS MODAL --- */}
                        {
                            showClassModal && (
                                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                                    <div className="bg-white rounded-[2rem] w-full max-w-lg p-8 animate-scale-in shadow-2xl overflow-y-auto max-h-[90vh]">
                                        <h3 className="text-2xl font-serif font-bold mb-6 text-primary-900 text-center">{editingClass ? '編輯課程' : '新增課程'}</h3>
                                        <div className="space-y-5">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">日期</label>
                                                <input
                                                    type="date"
                                                    className="w-full p-4 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-100 focus:border-primary-200 outline-none transition-all shadow-sm text-gray-900"
                                                    value={classForm.date}
                                                    onChange={e => setClassForm({ ...classForm, date: e.target.value })}
                                                    aria-label="課程日期"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">時間</label>
                                                    <input
                                                        type="time"
                                                        className="w-full p-4 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-100 focus:border-primary-200 outline-none transition-all shadow-sm text-gray-900"
                                                        value={classForm.time}
                                                        onChange={e => setClassForm({ ...classForm, time: e.target.value })}
                                                        aria-label="課程時間"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">人數上限</label>
                                                    <input
                                                        type="number"
                                                        className="w-full p-4 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-100 focus:border-primary-200 outline-none transition-all shadow-sm text-gray-900"
                                                        value={classForm.capacity}
                                                        onChange={e => setClassForm({ ...classForm, capacity: Number(e.target.value) })}
                                                        aria-label="課程人數上限"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">課程類型</label>
                                                <select
                                                    className="w-full p-4 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-100 focus:border-primary-200 outline-none transition-all shadow-sm text-gray-900 appearance-none"
                                                    value={classForm.classTypeId}
                                                    onChange={e => setClassForm({ ...classForm, classTypeId: e.target.value })}
                                                    aria-label="課程類型"
                                                >
                                                    {classTypes.map(ct => (
                                                        <option key={ct.id} value={ct.id}>{ct.name}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">授課老師</label>
                                                <input
                                                    type="text"
                                                    className="w-full p-4 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-100 focus:border-primary-200 outline-none transition-all shadow-sm text-gray-900"
                                                    value={classForm.instructor}
                                                    onChange={e => setClassForm({ ...classForm, instructor: e.target.value })}
                                                    aria-label="授課老師"
                                                />
                                            </div>
                                            {/* Add Image Input for Class */}
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">課程封面圖片 (選填)</label>
                                                <div className="flex gap-4">
                                                    <div className="flex-1">
                                                        <ImagePicker
                                                            value={classForm.image || ''}
                                                            onChange={(val) => setClassForm({ ...classForm, image: val })}
                                                            placeholder="選擇課程圖片..."
                                                            aspectRatio="video"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Price Inputs */}
                                            <div className="grid grid-cols-2 gap-4 pt-2">
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">單堂價格 (Price)</label>
                                                    <input
                                                        type="number"
                                                        className="w-full p-4 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-100 focus:border-primary-200 outline-none transition-all shadow-sm text-gray-900"
                                                        placeholder="預設: 500"
                                                        value={classForm.price || ''}
                                                        onChange={e => setClassForm({ ...classForm, price: Number(e.target.value) })}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">會員優惠價 (Member)</label>
                                                    <input
                                                        type="number"
                                                        className="w-full p-4 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-100 focus:border-primary-200 outline-none transition-all shadow-sm text-gray-900"
                                                        placeholder="選填"
                                                        value={classForm.memberPrice || ''}
                                                        onChange={e => setClassForm({ ...classForm, memberPrice: Number(e.target.value) })}
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-100">
                                                <button onClick={() => setShowClassModal(false)} className="px-6 py-3 rounded-xl text-gray-400 hover:text-gray-600 font-bold transition-colors">取消</button>
                                                <button onClick={handleSaveClass} className="px-8 py-3 bg-primary-900 text-white rounded-xl font-bold hover:bg-primary-950 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">{editingClass ? '儲存修改' : '確認新增'}</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        }

                        {/* --- ADD/EDIT PRODUCT MODAL (Same as before) --- */}
                        {
                            showProductModal && (
                                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                                    <div className="bg-white rounded-[2rem] w-full max-w-2xl p-8 animate-scale-in max-h-[90vh] overflow-y-auto shadow-2xl">
                                        <h3 className="text-2xl font-serif font-bold mb-6 text-center text-primary-900">{editingProduct ? '編輯產品' : '新增產品'}</h3>
                                        <div className="space-y-6">
                                            {/* Basic Info */}
                                            <div className="grid grid-cols-3 gap-4">
                                                <div className="col-span-2">
                                                    <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">產品名稱</label>
                                                    <input className="w-full p-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-100 outline-none" placeholder="產品名稱" value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })} />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">產品類別</label>
                                                    <select
                                                        className="w-full p-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-100 outline-none appearance-none"
                                                        value={productForm.category}
                                                        onChange={e => setProductForm({ ...productForm, category: e.target.value })}
                                                        aria-label="產品類別"
                                                    >
                                                        <option value="Apparel">服飾 (Apparel)</option>
                                                        <option value="Fragrance">香氛 (Fragrance)</option>
                                                        <option value="Equipment">輔具 (Equipment)</option>
                                                        <option value="Accessory">配件 (Accessory)</option>
                                                    </select>
                                                </div>
                                            </div>

                                            {/* Price & Stock */}
                                            <div className="grid grid-cols-3 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">原價 (Price)</label>
                                                    <div className="relative">
                                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                                        <input type="number" className="w-full pl-7 p-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-100 outline-none" placeholder="0" value={productForm.price || ''} onChange={e => setProductForm({ ...productForm, price: Number(e.target.value) })} />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-primary-600 mb-1.5 ml-1 uppercase tracking-wider">會員價 (Member)</label>
                                                    <div className="relative">
                                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                                                        <input type="number" className="w-full pl-7 p-3 bg-white border border-primary-200 rounded-xl text-primary-900 font-bold focus:ring-2 focus:ring-primary-100 outline-none bg-primary-50/30" placeholder="選填" value={productForm.memberPrice || ''} onChange={e => setProductForm({ ...productForm, memberPrice: Number(e.target.value) })} />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">庫存 (Stock)</label>
                                                    <input type="number" className="w-full p-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-100 outline-none" placeholder="0" value={productForm.stock || ''} onChange={e => setProductForm({ ...productForm, stock: Number(e.target.value) })} />
                                                </div>
                                            </div>

                                            {/* Dynamic Fields based on Category */}
                                            {productForm.category === 'Apparel' && (
                                                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                                    <label className="block text-xs font-bold text-gray-400 mb-2 ml-1 uppercase tracking-wider">尺碼選擇 (可複選)</label>
                                                    <div className="flex flex-wrap gap-2">
                                                        {ALL_SIZES.map(size => (
                                                            <button
                                                                key={size}
                                                                onClick={() => toggleSize(size)}
                                                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all border ${productForm.availableSizes?.includes(size)
                                                                    ? 'bg-primary-900 text-white border-primary-900'
                                                                    : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                                                                    }`}
                                                            >
                                                                {size}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {productForm.category === 'Fragrance' && (
                                                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 grid grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">容量 (如 10ml)</label>
                                                        <input className="w-full p-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-100 outline-none" placeholder="容量" value={productForm.volume} onChange={e => setProductForm({ ...productForm, volume: e.target.value })} />
                                                    </div>
                                                </div>
                                            )}

                                            {/* General Specs */}
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">重量 (如 0.5kg)</label>
                                                    <input className="w-full p-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-100 outline-none" placeholder="重量" value={productForm.weight} onChange={e => setProductForm({ ...productForm, weight: e.target.value })} />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">產品尺寸 (如 10x10 cm)</label>
                                                    <input className="w-full p-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:ring-2 focus:ring-primary-100 outline-none" placeholder="尺寸" value={productForm.dimensions} onChange={e => setProductForm({ ...productForm, dimensions: e.target.value })} />
                                                </div>
                                            </div>

                                            {/* Image Management (Up to 5) */}
                                            <div>
                                                <div className="flex justify-between items-center mb-1.5 ml-1">
                                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">產品圖片 (最多 5 張)</label>
                                                    <button onClick={addImageField} disabled={(productForm.images?.length || 0) >= 5} className="text-[10px] bg-primary-50 px-2 py-1 rounded hover:bg-primary-100 font-bold disabled:opacity-50 text-primary-900">
                                                        + 新增欄位
                                                    </button>
                                                </div>
                                                <div className="space-y-4">
                                                    {(productForm.images && productForm.images.length > 0 ? productForm.images : ['']).map((img, idx) => (
                                                        <div key={idx} className="flex gap-2 items-start">
                                                            <div className="flex-1">
                                                                <ImagePicker
                                                                    value={img}
                                                                    onChange={(val) => handleImageChange(idx, val)}
                                                                    placeholder={`產品圖片 URL #${idx + 1}`}
                                                                />
                                                            </div>
                                                            {img && (
                                                                <button
                                                                    onClick={(e) => {
                                                                        e.preventDefault();
                                                                        // Simulated AI Optimization
                                                                        const btn = e.currentTarget;
                                                                        const originalContent = btn.innerHTML;
                                                                        btn.innerHTML = '<svg class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"></path></svg>';
                                                                        setTimeout(() => {
                                                                            btn.innerHTML = originalContent;
                                                                            alert('AI 智能修圖完成！已自動調整亮度與對比度。');
                                                                        }, 1500);
                                                                    }}
                                                                    className="p-3 text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors mt-8"
                                                                    title="AI 一鍵優化"
                                                                >
                                                                    <Wand2 size={16} />
                                                                </button>
                                                            )}
                                                            {idx > 0 && (
                                                                <button onClick={() => removeImageField(idx)} className="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-colors mt-8" title="移除圖片">
                                                                    <Trash2 size={16} />
                                                                </button>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 mb-1.5 ml-1 uppercase tracking-wider">產品描述</label>
                                                <textarea className="w-full p-3 bg-white border border-gray-200 rounded-xl h-24 text-gray-900 focus:ring-2 focus:ring-primary-100 outline-none resize-none" placeholder="描述..." value={productForm.description} onChange={e => setProductForm({ ...productForm, description: e.target.value })} />
                                            </div>

                                            <div className="flex justify-end gap-3 mt-4 pt-6 border-t border-gray-100">
                                                <button onClick={() => setShowProductModal(false)} className="px-6 py-3 rounded-xl text-gray-500 hover:bg-gray-100 font-bold transition-colors">取消</button>
                                                <button onClick={handleSaveProduct} className="px-8 py-3 bg-primary-900 text-white rounded-xl font-bold hover:bg-primary-950 shadow-lg hover:shadow-xl hover:-translate-y-0.5">{editingProduct ? '儲存修改' : '確認新增'}</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        }

                        {/* --- STUDENT DETAIL MODAL --- */}
                        {showStudentModal && selectedStudent && (
                            <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 p-0 md:p-4 backdrop-blur-sm">
                                <div className="bg-white rounded-t-[2.5rem] md:rounded-[2.5rem] w-full max-w-xl p-8 animate-slide-up md:animate-scale-in shadow-2xl relative">
                                    <button onClick={() => setShowStudentModal(false)} className="absolute top-6 right-6 p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors"><X size={20} /></button>

                                    <div className="flex items-center gap-6 mb-8">
                                        <div className="w-20 h-20 rounded-[2rem] bg-gray-100 overflow-hidden border-2 border-primary-100 p-1">
                                            {selectedStudent.avatar ? <img src={selectedStudent.avatar} alt={selectedStudent.name || 'User'} className="w-full h-full object-cover rounded-[1.5rem]" /> : <div className="w-full h-full flex items-center justify-center text-primary-300 text-3xl font-serif">{(selectedStudent.name || 'U').charAt(0)}</div>}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold text-gray-800">{selectedStudent.name}</h3>
                                            <p className="text-sm text-gray-400">ID: {selectedStudent.id}</p>
                                            <div className="flex gap-2 mt-2">
                                                <select
                                                    value={selectedStudent.role}
                                                    onChange={(e) => {
                                                        updateUserRole(selectedStudent.id, e.target.value as any);
                                                        setSelectedStudent({ ...selectedStudent, role: e.target.value });
                                                    }}
                                                    className="text-[10px] font-bold px-2 py-1 bg-gray-100 rounded-lg border-none outline-none focus:ring-2 focus:ring-primary-100"
                                                    aria-label="更變角色"
                                                >
                                                    <option value="student">STUDENT</option>
                                                    <option value="teacher">TEACHER</option>
                                                    <option value="admin">ADMIN</option>
                                                </select>
                                                {selectedStudent.referredBy && (
                                                    <span className="text-[10px] font-bold px-2 py-1 bg-blue-50 text-blue-600 rounded-lg flex items-center gap-1">
                                                        <Share2 size={10} /> 由 {users.find(u => u.id === selectedStudent.referredBy)?.name || '系統'} 推薦
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-8">
                                        <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">帳戶餘額</p>
                                            <div className="flex items-end gap-2">
                                                <p className="text-3xl font-black text-primary-900">{selectedStudent.credits}</p>
                                                <p className="text-sm text-gray-400 pb-1">點</p>
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">累積消費</p>
                                            <div className="flex items-end gap-2">
                                                <p className="text-3xl font-black text-gray-700">{(selectedStudent.totalSpent || 0).toLocaleString()}</p>
                                                <p className="text-sm text-gray-400 pb-1">NTD</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 mb-3 ml-1 uppercase tracking-wider">點數與方案操作</label>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => {
                                                        const amount = prompt('請輸入要增加的點數數量:', '10');
                                                        if (amount) {
                                                            updateUserCredits(selectedStudent.id, selectedStudent.credits + Number(amount));
                                                            setSelectedStudent({ ...selectedStudent, credits: selectedStudent.credits + Number(amount) });
                                                        }
                                                    }}
                                                    className="flex-1 py-3 bg-white border border-primary-200 text-primary-900 rounded-2xl text-xs font-bold hover:bg-primary-50 transition-all flex items-center justify-center gap-2"
                                                >
                                                    <Plus size={14} /> 匯入點數
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        const amount = prompt('請輸入要扣除的點數數量:', '1');
                                                        if (amount) {
                                                            updateUserCredits(selectedStudent.id, Math.max(0, selectedStudent.credits - Number(amount)));
                                                            setSelectedStudent({ ...selectedStudent, credits: Math.max(0, selectedStudent.credits - Number(amount)) });
                                                        }
                                                    }}
                                                    className="flex-1 py-3 bg-white border border-gray-200 text-gray-500 rounded-2xl text-xs font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                                                >
                                                    <span className="text-lg">-</span> 手動扣點
                                                </button>
                                            </div>
                                        </div>

                                        <div className="bg-primary-900 rounded-[2rem] p-6 text-white text-center">
                                            <p className="text-xs opacity-70 mb-1">方案狀態</p>
                                            <h4 className="text-lg font-bold mb-3">{selectedStudent.activePlan ? (selectedStudent.activePlan === 'p3' ? '半年特惠方案' : '月費暢遊方案') : '目前無活動方案'}</h4>
                                            {selectedStudent.subscriptionEndDate && <p className="text-[10px] opacity-50 uppercase tracking-widest">有效期至 {selectedStudent.subscriptionEndDate.split('T')[0]}</p>}
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-8 border-t border-gray-100">
                                        <button className="w-full py-4 text-xs font-bold text-gray-400 hover:text-red-500 transition-colors uppercase tracking-widest">停用該帳號權限</button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div >
        </div >
    );
};

export default AdminDashboard;
