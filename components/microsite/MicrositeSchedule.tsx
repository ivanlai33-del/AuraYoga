import React from 'react';
import { Calendar, Clock, ChevronRight } from 'lucide-react';
import { ClassSession, ThemeStyles } from '../../types/microsite';

interface MicrositeScheduleProps {
    classes: ClassSession[];
    theme: ThemeStyles;
    onBook: (classId: number) => void;
}

const MicrositeSchedule: React.FC<MicrositeScheduleProps> = ({ classes, theme, onBook }) => {
    return (
        <section>
            <h2 className="font-bold text-2xl mb-6 flex items-center justify-between">
                <span>近期課程</span>
                <span className={`text-xs font-normal border px-3 py-1 rounded-full cursor-pointer hover:bg-gray-50 flex items-center gap-1`}>
                    <Calendar size={12} /> 完整課表
                </span>
            </h2>
            <div className="space-y-4">
                {classes.map(cls => (
                    <div key={cls.id} className={`${theme.card} p-5 rounded-2xl shadow-sm flex items-center justify-between group hover:shadow-md transition-all`}>
                        <div className="flex items-center gap-4">
                            <div className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl ${theme.bg} text-gray-600 shrink-0`}>
                                <span className="text-xs font-bold">{cls.date}</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800 text-lg group-hover:text-primary-900 transition-colors">{cls.name}</h3>
                                <div className="text-xs text-gray-400 flex items-center gap-3 mt-1">
                                    <span className="flex items-center gap-1"><Clock size={10} /> {cls.time}</span>
                                    {cls.spots === 0 ? (
                                        <span className="text-red-400 font-bold">已額滿</span>
                                    ) : (
                                        <span className={`${theme.accent} font-bold`}>剩 {cls.spots} 席</span>
                                    )}
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={() => onBook(cls.id)}
                            disabled={cls.spots === 0}
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${cls.spots === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : `${theme.primary} text-white shadow-lg group-hover:scale-110`} transition-all`}
                        >
                            {cls.spots === 0 ? <Clock size={16} /> : <ChevronRight size={20} />}
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MicrositeSchedule;
