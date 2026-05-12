import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, PointTransaction } from '../types';
import { useNotification } from './NotificationContext';
import liff from '@line/liff';
import { db, auth } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  loginWithLine: () => Promise<void>;
  loginAsAdmin: () => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  updateCredits: (amount: number, reason: string) => void;
  updateProfile: (data: Partial<User>) => void;
  addBooking: (classId: string) => void;
  toggleAutoRenew: () => void;
  upgradePlan: (planId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { notify } = useNotification();

  const initLiff = async () => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const ref = urlParams.get('ref');
      if (ref) {
        localStorage.setItem('aura_ref', ref);
      }

      const liffId = import.meta.env.VITE_LINE_LIFF_ID || import.meta.env.REACT_APP_LINE_LIFF_ID;
      await liff.init({ liffId });

      if (liff.isLoggedIn()) {
        const lineProfile = await liff.getProfile();
        const firestoreUser = await syncUserToFirestore(lineProfile);
        setUser(firestoreUser);
      }
    } catch (err) {
      console.error('LIFF Initialization failed', err);
    } finally {
      setLoading(false);
    }
  };

  const syncUserToFirestore = async (lineProfile: any): Promise<User> => {
    const userRef = doc(db, 'users', lineProfile.userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      const savedRef = localStorage.getItem('aura_ref');
      const newUser: User = {
        id: lineProfile.userId,
        lineId: lineProfile.userId,
        name: lineProfile.displayName,
        email: '', // LINE doesn't give email by default
        avatar: lineProfile.pictureUrl,
        role: 'student',
        credits: 0,
        pointHistory: [],
        bookings: [],
        referredBy: savedRef || undefined,
        referredStudents: [],
        referralCount: 0
      };
      await setDoc(userRef, newUser);
      if (savedRef) localStorage.removeItem('aura_ref');
      return newUser;
    } else {
      const userData = userSnap.data() as User;
      const updatedUser = {
        ...userData,
        name: lineProfile.displayName,
        avatar: lineProfile.pictureUrl,
      };
      await setDoc(userRef, updatedUser, { merge: true });
      return updatedUser;
    }
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('dev') === 'admin') {
      const mockAdmin: User = {
        id: 'dev-admin-id',
        lineId: 'dev-admin-line-id',
        name: 'AuraYoga',
        email: 'teacher@aurayoga.com',
        avatar: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=2626&auto=format&fit=crop', // Female Yoga Instructor
        role: 'teacher',
        activePlan: 'teacher_pro',
        subscriptionStatus: 'active',
        subscriptionEndDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        credits: 9999,
        pointHistory: [],
        bookings: [],
        social: {
          instagram: 'https://instagram.com/aurayoga',
          facebook: 'https://facebook.com/aurayoga',
          website: 'https://aurayoga.com'
        }
      };
      setUser(mockAdmin);
      notify('success', '已登入：AuraYoga (Teacher Pro)');
    } else {
      initLiff();
    }
  }, []);

  const loginWithLine = async () => {
    if (!liff.isLoggedIn()) {
      liff.login();
    }
  };

  const loginAsAdmin = async () => {
    // This is typically done via a secret door or email login
    // For now, let's keep it as is or implement a specific check
    notify('info', '請聯絡開發人員設定管理員權限');
  };

  const logout = () => {
    if (liff.isLoggedIn()) {
      liff.logout();
      setUser(null);
      notify('info', '已安全登出');
      window.location.reload();
    }
  };

  const updateCredits = async (amount: number, reason: string) => {
    if (user) {
      const type = amount > 0 ? 'credit' : 'debit';
      const newTransaction: PointTransaction = {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString().split('T')[0],
        type,
        amount: Math.abs(amount),
        description: reason
      };

      const updatedUser = {
        ...user,
        credits: user.credits + amount,
        pointHistory: [newTransaction, ...user.pointHistory]
      };

      setUser(updatedUser);
      await setDoc(doc(db, 'users', user.id), updatedUser, { merge: true });
    }
  };

  const updateProfile = async (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      await setDoc(doc(db, 'users', user.id), updatedUser, { merge: true });
      notify('success', '個人資料已更新');
    }
  };

  const addBooking = async (classId: string) => {
    if (user) {
      if (user.bookings.includes(classId)) return;
      const updatedUser = { ...user, bookings: [...user.bookings, classId] };
      setUser(updatedUser);
      await setDoc(doc(db, 'users', user.id), updatedUser, { merge: true });
    }
  };

  const toggleAutoRenew = () => {
    if (!user) return;
    const isAutoRenew = !user.autoRenew;
    const updatedUser = { ...user, autoRenew: isAutoRenew };
    setUser(updatedUser);
    setDoc(doc(db, 'users', user.id), updatedUser, { merge: true });
    notify('info', isAutoRenew ? '自動續約已開啟' : '自動續約已關閉');
  };

  const upgradePlan = (planId: string) => {
    if (!user) return;
    const updatedUser: User = {
      ...user,
      activePlan: planId,
      subscriptionStatus: 'active',
      subscriptionEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      billingHistory: [
        {
          id: `INV-${Math.floor(Math.random() * 10000)}`,
          date: new Date().toISOString(),
          amount: planId === 'p3' ? 12000 : 3600,
          planName: planId === 'p3' ? '半年特惠方案' : '單月續約',
          status: 'paid'
        },
        ...(user.billingHistory || [])
      ]
    };
    setUser(updatedUser);
    setDoc(doc(db, 'users', user.id), updatedUser, { merge: true });
    notify('success', '方案升級成功！');
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      loginWithLine,
      loginAsAdmin,
      logout,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin' || user?.activePlan === 'teacher_pro',
      updateCredits,
      updateProfile,
      addBooking,
      toggleAutoRenew,
      upgradePlan
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a AuthProvider');
  }
  return context;
};
