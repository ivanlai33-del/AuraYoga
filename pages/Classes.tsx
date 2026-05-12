import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MEMBERSHIP_PLANS, CONTACT_INFO } from '../constants';
import { useData } from '../contexts/DataContext';
import { Clock, Calendar as CalendarIcon, ChevronRight, User, Check, ChevronLeft, MapPin } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const getTagStyle = (tag: string) => {
  if (tag.includes('火') || tag.includes('熱') || tag.includes('汗') || tag.includes('陽')) return "text-orange-600 bg-orange-50 border-orange-100";
  if (tag.includes('靜') || tag.includes('癒') || tag.includes('舒') || tag.includes('陰')) return "text-purple-600 bg-purple-50 border-purple-100";
  if (tag.includes('準') || tag.includes('細') || tag.includes('正位')) return "text-blue-600 bg-blue-50 border-blue-100";
  if (tag.includes('心') || tag.includes('力') || tag.includes('效') || tag.includes('肌')) return "text-emerald-600 bg-emerald-50 border-emerald-100";
  if (tag.includes('沉') || tag.includes('冥') || tag.includes('靈')) return "text-indigo-600 bg-indigo-50 border-indigo-100";
  return "text-gray-500 bg-gray-50 border-gray-100";
};

const Classes: React.FC = () => {
  const { schedule, classTypes } = useData();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'schedule' | 'types'>('schedule');
  const [scheduleView, setScheduleView] = useState<'list' | 'calendar'>('list');
  const [activeCategory, setActiveCategory] = useState<'all' | 'Yoga' | 'Pilates'>('all');

  // White Screen Fix: Safeguard against loading state
  if (!schedule || !classTypes) {
    return <div className="p-10 text-center text-gray-500">Loading classes...</div>;
  }

  const now = new Date();
  const currentYear = now.getFullYear();
  // ... (omitted lines)

  const currentMonth = now.getMonth(); // 0-indexed
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const calendarDays = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-24 animate-fade-in">

      {/* Simplified Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl font-serif font-bold text-primary-900">課程預約</h1>

        {/* Tab Switcher */}
        <div className="bg-gray-100 p-1 rounded-xl inline-flex self-start md:self-auto">
          <button
            onClick={() => setActiveTab('schedule')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'schedule'
              ? 'bg-white text-primary-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
              }`}
          >
            課表
          </button>
          <button
            onClick={() => setActiveTab('types')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'types'
              ? 'bg-white text-primary-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
              }`}
          >
            介紹
          </button>
        </div>
      </div>

      {activeTab === 'schedule' && (
        <div className="animate-fade-in">
          {/* Date/View Controls */}
          <div className="flex justify-between items-center mb-4">
            <div className="text-lg font-bold text-gray-700">{now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
            <div className="bg-white p-1 rounded-lg border border-gray-200 inline-flex">
              <button
                onClick={() => setScheduleView('list')}
                className={`p-1.5 rounded-md transition-colors ${scheduleView === 'list' ? 'bg-primary-100 text-primary-900' : 'text-gray-400'}`}
              >
                <ChevronRight size={18} className="rotate-90" />
              </button>
              <button
                onClick={() => setScheduleView('calendar')}
                className={`p-1.5 rounded-md transition-colors ${scheduleView === 'calendar' ? 'bg-primary-100 text-primary-900' : 'text-gray-400'}`}
              >
                <CalendarIcon size={18} />
              </button>
            </div>
          </div>

          {scheduleView === 'list' ? (
            <div className="space-y-3">
              {schedule.length === 0 ? (
                <div className="text-center py-10 text-gray-400 border-2 border-dashed border-gray-100 rounded-2xl">目前沒有課程</div>
              ) : (
                schedule
                  .filter(s => {
                    const cInfo = classTypes.find(c => c.id === s.classTypeId);
                    if (activeCategory === 'all') return true;
                    return cInfo?.primaryCategory === activeCategory;
                  })
                  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                  .map((session) => {
                    const classInfo = classTypes.find(c => c.id === session.classTypeId);
                    // If class info not found, fallback to basic display or skip
                    if (!classInfo) return null;
                    const isFull = session.spots === 0;

                    return (
                      <div key={session.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 hover:border-primary-200 transition-colors relative overflow-hidden">
                        {/* AI Conversion Optimization Badges */}
                        {session.spots > 0 && (session.capacity - session.spots) / session.capacity > 0.7 && (
                          <div className="absolute top-0 right-0 bg-red-500 text-white text-[8px] font-bold px-2 py-0.5 rounded-bl-lg z-10 animate-pulse">
                            即將額滿 (剩 {session.spots} 席)
                          </div>
                        )}
                        {classInfo.difficulty === 'Trial' && (
                          <div className="absolute top-0 left-0 bg-primary-900 text-white text-[8px] font-bold px-2 py-0.5 rounded-br-lg z-10">
                            新手首選 ✨
                          </div>
                        )}
                        {/* Date Box */}
                        <div className="flex flex-col items-center justify-center w-12 h-12 bg-gray-50 rounded-xl text-gray-600 border border-gray-100 shrink-0">
                          <span className="text-[10px] font-bold uppercase">{new Date(session.date).toLocaleDateString('en-US', { weekday: 'short' })}</span>
                          <span className="text-lg font-bold leading-none">{new Date(session.date).getDate()}</span>
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-800 truncate">{classInfo.name}</h3>
                          <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                            <span className="flex items-center"><Clock size={12} className="mr-1" /> {session.time}</span>
                            <a
                              href={CONTACT_INFO.googleMapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center hover:text-primary-900 transition-colors"
                            >
                              <MapPin size={12} className="mr-1 text-primary-400" />
                              林口本館
                            </a>
                          </div>
                        </div>
                        {/* Tags */}
                        {classInfo.tags && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {classInfo.tags.slice(0, 3).map(tag => (
                              <span key={tag} className={`text-[10px] px-2 py-0.5 rounded-md border ${getTagStyle(tag)}`}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Action Button */ }
                    <Link
                      to={`/booking/${session.id}`}
                      className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-transform active:scale-95 ${isFull
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-orange-500 text-white shadow-md hover:bg-orange-600 hover:shadow-lg'
                        }`}
                      onClick={(e) => isFull && e.preventDefault()}
                    >
                      {isFull ? '候補' : '預約'}
                    </Link>
                    </div>
          );
                })
              )}
        </div>
      ) : (
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
            <div key={d} className="text-center text-xs text-gray-400 font-bold">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, idx) => {
            if (!day) return <div key={idx} className="h-20 bg-gray-50/50 rounded-lg"></div>;

            const dateStr = `${currentYear}-${(currentMonth + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
            const dayClasses = schedule.filter(s => s.date === dateStr);
            const hasClass = dayClasses.length > 0;

            return (
              <div key={idx} className={`min-h-[5rem] rounded-lg p-1 border ${hasClass ? 'bg-white border-gray-200' : 'bg-gray-50/30 border-transparent'}`}>
                <span className="text-xs font-bold text-gray-400 mb-1 block text-center">{day}</span>
                <div className="space-y-1">
                  {dayClasses.map(session => {
                    const classInfo = classTypes.find(c => c.id === session.classTypeId);
                    return (
                      <Link
                        key={session.id}
                        to={`/booking/${session.id}`}
                        className={`block w-full h-1.5 rounded-full ${classInfo?.color} mb-1`}
                        title={`${session.time} ${classInfo?.name}`}
                      />
                    )
                  })}
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-center text-xs text-gray-400 mt-4">點選列表模式查看詳細資訊</p>
      </div>
          )}

      {/* Quick Pricing Info (Embedded) */}
      <div className="mt-8 pt-8 border-t border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4 text-sm">熱門方案</h3>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {MEMBERSHIP_PLANS.slice(0, 2).map(plan => (
            <div key={plan.id} className="min-w-[240px] bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-primary-900">{plan.name}</span>
                <span className="font-serif font-bold text-lg">${plan.price.toLocaleString()}</span>
              </div>
              <p className="text-xs text-gray-500 mb-3">{plan.description}</p>
              {/* Updated to Link to Membership Purchase Page */}
              <Link
                to={`/membership/${plan.id}`}
                className="mt-auto w-full py-2 bg-primary-50 text-primary-900 rounded-lg text-xs font-bold hover:bg-primary-100 text-center"
              >
                購買方案
              </Link>
            </div>
          ))}
        </div>
      </div>
      {activeTab === 'types' && (
        <div className="space-y-4 animate-fade-in">
          {classTypes
            .filter(c => activeCategory === 'all' || c.primaryCategory === activeCategory)
            .map((cls) => (
              <div key={cls.id} className="bg-white rounded-2xl p-4 border border-gray-100 flex gap-4">
                <img src={cls.image} className="w-20 h-20 rounded-xl object-cover bg-gray-100 shrink-0" alt={cls.name} />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-800">{cls.name}</h3>
                    <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-500">{cls.difficulty}</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed mb-2">{cls.description}</p>
                  {/* Tags in Types View */}
                  {cls.tags && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {cls.tags.map(tag => (
                        <span key={tag} className="text-[10px] text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded-md border border-gray-100">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <button
                    onClick={() => setActiveTab('schedule')}
                    className="text-primary-900 text-xs font-bold flex items-center gap-1 hover:underline"
                  >
                    查看時間 <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default Classes;
