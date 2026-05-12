
import React, { useState } from 'react';
import { TeacherMicrositeData, ThemeStyles } from '../../types/microsite';
import MicrositeHero from '../../components/microsite/MicrositeHero';
import MicrositeBio from '../../components/microsite/MicrositeBio';
import MicrositeSchedule from '../../components/microsite/MicrositeSchedule';
import MicrositeReviews from '../../components/microsite/MicrositeReviews';
import MicrositeFooter from '../../components/microsite/MicrositeFooter';
import MicrositeProducts from '../../components/microsite/MicrositeProducts';
import MicrositeStickyBar from '../../components/microsite/MicrositeStickyBar';
import BookingModal from '../../components/microsite/BookingModal';

type ThemeId = 'serene' | 'vitality' | 'minimal';

const THEMES: Record<ThemeId, ThemeStyles> = {
    serene: {
        name: '寧靜藍 (Serene)',
        bg: 'bg-slate-50',
        primary: 'bg-slate-900',
        accent: 'text-sky-600',
        card: 'bg-white',
        font: 'font-sans'
    },
    vitality: {
        name: '活力橘 (Vitality)',
        bg: 'bg-orange-50',
        primary: 'bg-orange-600',
        accent: 'text-amber-600',
        card: 'bg-white',
        font: 'font-serif'
    },
    minimal: {
        name: '極簡白 (Minimal)',
        bg: 'bg-white',
        primary: 'bg-black',
        accent: 'text-gray-600',
        card: 'bg-gray-50 border border-gray-100',
        font: 'font-mono'
    }
};

const TeacherPageDemo: React.FC = () => {
    const [currentTheme, setCurrentTheme] = useState<ThemeId>('serene');
    const theme = THEMES[currentTheme];
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [selectedClassId, setSelectedClassId] = useState<number | null>(null);

    const [teacher, setTeacher] = useState<TeacherMicrositeData>({
        id: 'lanny_lin',
        themeId: 'serene',
        name: 'Lanny Lin',
        title: '身心靈瑜珈療癒師',
        bio: '擁有 10 年教學經驗，專注於女性骨盆修復與孕期瑜珈。我相信每一個身體都有自我療癒的能力，我的課堂不只是運動，更是與自己對話的時間。',
        location: '台北市・中山區',
        image: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1200&auto=format&fit=crop',
        tags: ['孕婦瑜珈', '骨盆修復', '哈達瑜珈', '頌缽療癒'],
        stats: { students: 1200, hours: 5000, rating: 4.9 },
        social: {
            instagram: 'https://instagram.com/lanny',
            facebook: 'https://facebook.com/lanny',
            website: 'https://lannyyoga.com'
        },
        products: [
            { id: 1, name: 'Lanny 天然橡膠瑜珈墊', price: 1280, image: 'https://images.unsplash.com/photo-1592432678010-aec51987caca?q=80&w=800&auto=format&fit=crop' },
            { id: 2, name: '冥想薰衣草眼枕', price: 450, image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=800&auto=format&fit=crop' },
        ],
        schedule: [
            { id: 1, date: '明天', time: '10:00', name: '晨間喚醒流動', spots: 3 },
            { id: 2, date: '週五', time: '19:30', name: '舒眠陰瑜珈', spots: 0 },
            { id: 3, date: '週六', time: '14:00', name: '基礎哈達', spots: 8 },
        ],
        reviews: [
            { id: 1, author: 'Alice Chen', rating: 5, content: 'Lanny 老師的聲音非常溫柔，上完課後感覺整個人都放鬆了下來，強烈推薦！' },
            { id: 2, author: 'Sophie Wu', rating: 5, content: '孕期瑜珈對我的幫助很大，緩解了腰痠背痛，老師非常細心指導每個動作。' }
        ]
    });

    const handleNameChange = (e: React.FormEvent<HTMLHeadingElement>) => {
        const newName = e.currentTarget.textContent || '';
        setTeacher(prev => ({ ...prev, name: newName }));
        document.title = `${newName} - AuraYoga`;
    };

    const handleBookClass = (classId?: number) => {
        if (classId) setSelectedClassId(classId);
        setIsBookingModalOpen(true);
    };

    const selectedClassSession = teacher.schedule.find(s => s.id === selectedClassId);

    return (
        <div className={`min-h-screen ${theme.bg} ${theme.font} pb-20 relative transition-colors duration-500`}>

            {/* Control Panel (Demo Only) */}
            <div className="fixed top-4 right-4 z-50 flex flex-col items-end gap-2">
                <div className="bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-gray-100 mb-2">
                    <label className="block text-xs font-bold text-gray-500 mb-1">個人資料設定 (Source of Truth)</label>
                    <input
                        type="text"
                        value={teacher.name}
                        onChange={(e) => {
                            const newName = e.target.value;
                            setTeacher(prev => ({ ...prev, name: newName }));
                            document.title = `${newName} - AuraYoga`;
                        }}
                        className="border border-gray-300 rounded px-2 py-1 text-sm w-40 font-bold text-gray-800 focus:outline-none focus:border-blue-500"
                        placeholder="輸入老師名稱..."
                    />
                </div>

                <div className="flex gap-2">
                    {Object.entries(THEMES).map(([key, t]) => (
                        <button
                            key={key}
                            onClick={() => setCurrentTheme(key as ThemeId)}
                            className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg transition-all ${currentTheme === key ? 'bg-white text-black scale-110' : 'bg-black/50 text-white backdrop-blur-md hover:bg-black/70'}`}
                        >
                            {t.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Custom Navigation (Microsite Style) */}
            <nav className={`fixed top-0 left-0 p-6 z-40 transition-all duration-300 w-full`}>
                <div className="flex items-center gap-3">
                    <span className="font-cursive text-2xl drop-shadow-md text-white">{teacher.name}.</span>
                    <div className="h-4 w-px bg-white/50"></div>
                    <span className="text-xs font-bold tracking-widest uppercase text-white/80">{teacher.title}</span>
                </div>
            </nav>

            <MicrositeHero
                name={teacher.name}
                title={teacher.title}
                location={teacher.location}
                image={teacher.image}
                theme={theme}
                isEditable={true}
                onNameChange={handleNameChange}
            />

            {/* Main Content */}
            <div className="max-w-xl mx-auto px-6 py-8 pb-24 space-y-12">
                <MicrositeBio
                    teacherName={teacher.name}
                    bio={teacher.bio}
                    stats={teacher.stats}
                    tags={teacher.tags}
                    social={teacher.social}
                    theme={theme}
                />

                <MicrositeProducts
                    teacherName={teacher.name}
                    products={teacher.products}
                    theme={theme}
                />

                <MicrositeSchedule
                    classes={teacher.schedule}
                    theme={theme}
                    onBook={handleBookClass}
                />

                <MicrositeReviews
                    reviews={teacher.reviews}
                    theme={theme}
                />
            </div>

            <MicrositeFooter
                teacher={teacher}
                theme={theme}
            />

            <MicrositeStickyBar
                theme={theme}
                onBook={() => handleBookClass()}
            />

            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                classSession={selectedClassSession}
                teacherName={teacher.name}
                theme={theme}
            />

        </div>
    );
};

export default TeacherPageDemo;
