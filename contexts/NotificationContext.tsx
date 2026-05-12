
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Notification } from '../types';
import { X, CheckCircle, AlertCircle, Info, MessageCircle } from 'lucide-react';

interface NotificationContextType {
  notify: (type: Notification['type'], message: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const notify = (type: Notification['type'], message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000); // Slightly longer for line messages
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}
      <div className="fixed top-20 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
        {notifications.map(note => (
          <div 
            key={note.id} 
            className={`flex items-start gap-3 px-4 py-3 rounded-2xl shadow-xl animate-fade-in border pointer-events-auto max-w-sm transition-transform hover:-translate-y-1 ${
              note.type === 'line' ? 'bg-[#06C755] text-white border-[#05b34c]' :
              note.type === 'success' ? 'bg-white border-green-100 text-green-700' :
              note.type === 'error' ? 'bg-white border-red-100 text-red-600' :
              'bg-white border-blue-100 text-blue-600'
            }`}
          >
            {note.type === 'line' && <MessageCircle size={20} className="text-white shrink-0 mt-0.5" />}
            {note.type === 'success' && <CheckCircle size={20} className="text-[#06C755] shrink-0 mt-0.5" />}
            {note.type === 'error' && <AlertCircle size={20} className="text-red-500 shrink-0 mt-0.5" />}
            {note.type === 'info' && <Info size={20} className="text-blue-500 shrink-0 mt-0.5" />}
            
            <div className="flex-1">
                {note.type === 'line' && <p className="text-[10px] font-bold opacity-80 mb-0.5">LINE 官方帳號</p>}
                <span className={`font-medium text-sm leading-tight ${note.type === 'line' ? 'text-white' : 'text-gray-700'}`}>{note.message}</span>
            </div>
            
            <button onClick={() => removeNotification(note.id)} className={`ml-2 ${note.type === 'line' ? 'text-white/70 hover:text-white' : 'text-gray-400 hover:text-gray-600'}`}>
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};
