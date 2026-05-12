import React, { useState } from 'react';
import { X, CheckCircle, Calendar } from 'lucide-react';
import { ClassSession, ThemeStyles } from '../../types/microsite';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    classSession?: ClassSession;
    teacherName: string;
    theme: ThemeStyles;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, classSession, teacherName, theme }) => {
    const [step, setStep] = useState<'form' | 'success'>('form');

    if (!isOpen) return null;

    const handleConfirm = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('success');
        setTimeout(() => {
            onClose();
            setStep('form'); // Reset for next time
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
            <div className={`relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all animate-fade-in-up`}>

                {step === 'form' ? (
                    <div className="p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-gray-800">預約確認</h3>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X size={20} className="text-gray-500" />
                            </button>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-xl mb-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className={`w-10 h-10 rounded-full ${theme.bg} flex items-center justify-center`}>
                                    <Calendar size={18} className={theme.accent} />
                                </div>
                                <div>
                                    <div className="font-bold text-gray-800">{classSession?.name || '體驗課程'}</div>
                                    <div className="text-xs text-gray-500">{teacherName}</div>
                                </div>
                            </div>
                            <div className="text-sm text-gray-600 pl-[52px]">
                                {classSession ? `${classSession.date} ${classSession.time}` : '時間待定'}
                            </div>
                        </div>

                        <form onSubmit={handleConfirm} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1">姓名</label>
                                <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-gray-200 focus:ring-0 transition-all font-sans" placeholder="請輸入您的姓名" required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1">電話</label>
                                <input type="tel" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-gray-200 focus:ring-0 transition-all font-sans" placeholder="0912-345-678" required />
                            </div>
                            <button type="submit" className={`w-full py-4 rounded-xl font-bold text-white shadow-lg ${theme.primary} hover:brightness-110 active:scale-95 transition-all mt-4`}>
                                確認預約
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="p-12 flex flex-col items-center justify-center text-center">
                        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6 animate-bounce">
                            <CheckCircle size={40} className="text-green-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">預約成功！</h3>
                        <p className="text-gray-500">我們期待在墊子上與您相見。</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingModal;
