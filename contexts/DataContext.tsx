
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ScheduledClass, Product, Order, ClassType, Teacher, User, ThemeConfig, PersonaConfig, PersonaVariant, SiteContent, Inquiry } from '../types';
import { SCHEDULE, PRODUCTS, CLASS_TYPES, AURA_PROFILE, THEMES, MARKETING_COPIES, ABOUT_VARIANTS, CONTACT_INTRO_VARIANTS, CONTACT_INFO } from '../constants';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, doc, setDoc, updateDoc, deleteDoc, writeBatch } from 'firebase/firestore';

interface DataContextType {
  schedule: ScheduledClass[];
  products: Product[];
  orders: Order[];
  classTypes: ClassType[];
  teacherProfile: Teacher;
  homeHeroImages: string[];
  users: User[];
  currentTheme: ThemeConfig;
  persona: PersonaConfig;
  siteSettings: { showReferralLink: boolean; customThemes: ThemeConfig[] };
  siteContent: SiteContent;
  inquiries: Inquiry[];
  // Actions
  addClass: (cls: ScheduledClass) => void;
  updateClass: (cls: ScheduledClass) => void;
  updateClassAttendees: (classId: string, userId: string, status: 'checked_in') => void;
  deleteClass: (id: string) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  updateClassType: (type: ClassType) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  updateTeacherProfile: (profile: Teacher) => void;
  updateHomeHeroImages: (urls: string[]) => void;
  updateUserRole: (userId: string, role: 'student' | 'admin') => void;
  updateUserCredits: (userId: string, credits: number) => void;
  updateTheme: (themeId: string) => void;
  updateThemeColors: (colors: ThemeConfig['colors']) => void;
  saveCustomTheme: (theme: ThemeConfig) => void;
  deleteCustomTheme: (id: string) => void;
  updateSiteSettings: (settings: Partial<{ showReferralLink: boolean; customThemes: ThemeConfig[] }>) => void;
  updateSiteContent: (content: Partial<SiteContent>) => void;
  addInquiry: (inquiry: Inquiry) => void;
  updateInquiryStatus: (id: string, status: Inquiry['status']) => void;
  deleteInquiry: (id: string) => void;
  generatePersona: (tags: string[]) => void;
  resetData: () => void; // New: Reset to default constants
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Helper to load from local storage with fallback
const loadState = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (e) {
    console.error('Error loading state', e);
    return fallback;
  }
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize state from LocalStorage or Constants
  // Initialize state
  const [schedule, setSchedule] = useState<ScheduledClass[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [classTypes, setClassTypes] = useState<ClassType[]>(CLASS_TYPES);
  const [teacherProfile, setTeacherProfile] = useState<Teacher>(AURA_PROFILE);
  const [homeHeroImages, setHomeHeroImages] = useState<string[]>(['https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80']);
  const [users, setUsers] = useState<User[]>([]);
  const [themeId, setThemeId] = useState<string>(localStorage.getItem('themeId') || 'lake');
  const [siteSettings, setSiteSettings] = useState<{ showReferralLink: boolean; customThemes: ThemeConfig[] }>(() => {
    const saved = loadState('siteSettings', { showReferralLink: false, customThemes: [] });
    return {
      showReferralLink: false,
      customThemes: [],
      ...saved
    };
  });
  const [customColors, setCustomColors] = useState<ThemeConfig['colors'] | null>(() => {
    const saved = localStorage.getItem('customColors');
    return saved ? JSON.parse(saved) : null;
  });

  // Default Initial Persona based on constants
  const initialPersona: PersonaConfig = {
    tags: ['#AuraYoga', '#Yoga', '#Professional'],
    variants: MARKETING_COPIES.slice(0, 5).map((m, i) => ({
      id: i,
      hero: m,
      about: ABOUT_VARIANTS[i] || ABOUT_VARIANTS[0],
      contactIntro: CONTACT_INTRO_VARIANTS[i] || CONTACT_INTRO_VARIANTS[0]
    })),
    lastGenerated: new Date().toISOString()
  };

  const [persona, setPersona] = useState<PersonaConfig>(() => {
    const saved = loadState<PersonaConfig | null>('persona', null);
    // Validate if saved persona has variants (prevent crash from old stale data)
    if (saved && saved.variants && saved.variants.length > 0) {
      return saved;
    }
    return initialPersona;
    return initialPersona;
  });

  // Site Content State
  const defaultSiteContent: SiteContent = {
    home: {
      title: 'Find Your Inner Peace',
      subtitle: 'Join us for a journey of mindfulness and strength.',
      heroImage: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
    },
    about: {
      bio: 'AuraYoga has been empowering yoga instructors with digital tools...',
      philosophy: 'Empowering instructors to focus on teaching while we handle the tech.',
      title: '引領瑜伽品牌的數位轉型',
      content: 'AuraYoga 致力於提供最直覺、專業的數位品牌工具。我們深知每位導師都有獨特的教學風格，因此我們開發了 AI 智慧系統，幫助您一鍵生成高品質的形象與網站，讓您可以專注於課堂練習，其餘的交給我們。',
      images: []
    },
    contact: {
      intro: CONTACT_INTRO_VARIANTS[0],
      backgroundImage: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
      options: {
        community: true,
        corporate: true,
        product: true,
        private: true,
        workshop: true,
        general: true
      },
      locations: [],
      info: {
        phone: CONTACT_INFO.phone,
        address: CONTACT_INFO.address,
        email: CONTACT_INFO.email,
        line: CONTACT_INFO.line,
        googleMapsUrl: CONTACT_INFO.googleMapsUrl
      },
      socialLinks: {
        instagram: 'https://instagram.com/aurayoga.tw',
        facebook: 'https://facebook.com/aurayoga.tw',
        line: 'https://line.me/ti/p/@aurayoga_tw'
      }
    },
    shop: {
      title: 'Aura Select',
      subtitle: '嚴選瑜伽好物，延續練習的質感'
    },
    portal: {
      heroHeadline: '讓你的瑜伽專業化身為頂尖數位品牌',
      heroSubline: '不再只是在群組喊課。透過 AuraYoga，擁有具備 AI 智慧預約、病毒式裂變系統與專業財務分析的個人網站。',
      heroImage: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
      featuresHeadline: '專為瑜伽導師量身打造',
      featuresSubline: '所有功能都是為了提高預約率與學員黏著度而生。'
    }
  };

  const [siteContent, setSiteContent] = useState<SiteContent>(() => {
    const saved = loadState('siteContent', defaultSiteContent);
    // Deep merge to ensure new fields (like contact.info) are present
    return {
      ...defaultSiteContent,
      ...saved,
      contact: {
        ...defaultSiteContent.contact,
        ...saved.contact,
        info: saved.contact?.info || defaultSiteContent.contact.info,
        options: saved.contact?.options || defaultSiteContent.contact.options,
        locations: saved.contact?.locations || defaultSiteContent.contact.locations
      },
      home: {
        ...defaultSiteContent.home,
        ...saved.home,
        headline: saved.home?.headline || defaultSiteContent.home.headline,
        subline: saved.home?.subline || defaultSiteContent.home.subline
      },
      about: {
        ...defaultSiteContent.about,
        ...saved.about,
        title: saved.about?.title || defaultSiteContent.about.title,
        content: saved.about?.content || defaultSiteContent.about.content
      },
      portal: {
        ...defaultSiteContent.portal,
        ...(saved.portal || {})
      }
    };
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = loadState<Inquiry[]>('inquiries', []);
    if (saved.length === 0) {
      // Inject Mock Inquiries for Demo
      return [
        {
          id: 'mock-1',
          name: '艾迪生企業 (HR)',
          email: 'hr@edison.co',
          phone: '02-23456789',
          instagram: 'edison_corp',
          line: 'edison_hr',
          subject: '企業包場瑜珈課程諮詢',
          message: 'AuraYoga 小組您好，我們公司近期想尋找適合的瑜伽品牌合作夥伴。想了解關於「企業授權方案」與「品牌模組」的訂閱細節，期待進一步洽談。',
          type: 'cooperation',
          status: 'new',
          createdAt: new Date().toISOString()
        },
        {
          id: 'mock-2',
          name: '林曉涵',
          email: 'shawn.lin@gmail.com',
          line: 'shawn0321',
          subject: '產後修復私人課程諮詢',
          message: '老師想諮詢關於產後修復的私人課程。目前小孩剛滿三個月，想針對核心與骨盆底肌進行訓練。請問有提供到府授課嗎？或者是工作室有特定時段？',
          type: 'private_class',
          status: 'contacted',
          createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: 'mock-3',
          name: 'Aura Select 品牌部',
          email: 'brand@auraflow.com',
          subject: '品牌大使與產品開箱合作邀約',
          message: '老師您好，我們是 Aura Select 的合作夥伴。看到您的教學風格非常契合我們本季的「自然呼吸」系列，想邀請您擔任品牌大使並進行產品開箱合作，不知是否有意願進一步洽談？',
          type: 'general',
          status: 'resolved',
          createdAt: new Date(Date.now() - 172800000).toISOString()
        }
      ];
    }
    return saved;
  });

  // Theme Side Effect
  useEffect(() => {
    const preset = THEMES[themeId];
    const custom = siteSettings.customThemes.find(t => t.id === themeId);

    // Determine colors to use: customColors (if editing) > preset/saved_custom > default lake
    let colors = customColors || (custom ? custom.colors : (preset ? preset.colors : THEMES.lake.colors));

    const root = document.documentElement;
    root.style.setProperty('--color-primary', colors.primary);
    root.style.setProperty('--color-secondary', colors.secondary);
    root.style.setProperty('--color-accent', colors.accent);
    root.style.setProperty('--color-text', colors.text);
    root.style.setProperty('--color-bg', colors.bg);
    root.style.setProperty('--color-ai-portrait', colors.aiPortrait || colors.primary);
    root.style.setProperty('--color-ai-persona', colors.aiPersona || colors.accent);
    localStorage.setItem('themeId', themeId);
    if (customColors) {
      localStorage.setItem('customColors', JSON.stringify(customColors));
    } else {
      localStorage.removeItem('customColors');
    }
  }, [themeId, customColors, siteSettings.customThemes]);

  // --- Preview Logic ---
  const [isPreview, setIsPreview] = useState(false);

  useEffect(() => {
    // Force preview if URL contains ?preview=true
    const hash = window.location.hash;
    const queryStr = hash.includes('?') ? hash.split('?')[1] : '';
    const params = new URLSearchParams(queryStr);

    if (params.get('preview') === 'true') {
      setIsPreview(true);

      // Override Brand Name
      const name = params.get('brandName');
      if (name) {
        setTeacherProfile(prev => ({ ...prev, name }));
      }

      // Override Theme
      const theme = params.get('theme');
      if (theme && THEMES[theme]) {
        setThemeId(theme);
      }

      // Override Tags / Persona
      const tagsParam = params.get('tags');
      if (tagsParam) {
        const newTags = tagsParam.split(',').map(t => t.trim());
        generatePersona(newTags);
      }
    }
  }, []); // Only on mount or when URL changes (since iframe reloads)

  // Firebase Real-time Sync (Disabled in Preview Mode)
  useEffect(() => {
    if (isPreview) return;
    const q = query(collection(db, 'users'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
      setUsers(data);
    }, (error) => {
      console.warn("Firestore 'users' subscription failed:", error.message);
    });
    return () => unsubscribe();
  }, [isPreview]);

  useEffect(() => {
    if (isPreview) return;
    const q = query(collection(db, 'schedule'));
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ScheduledClass));
      if (data.length > 0) {
        setSchedule(data);
      } else {
        const hasSeeded = localStorage.getItem('aura_seeded_schedule_v2');
        if (!hasSeeded) {
          const batch = writeBatch(db);
          SCHEDULE.forEach(s => {
            const ref = doc(db, 'schedule', s.id);
            batch.set(ref, s);
          });
          await batch.commit();
          localStorage.setItem('aura_seeded_schedule_v2', 'true');
        } else {
          setSchedule([]);
        }
      }
    }, (error) => {
      console.warn("Firestore 'schedule' subscription failed:", error.message);
    });
    return () => unsubscribe();
  }, [isPreview]);

  useEffect(() => {
    if (isPreview) return;
    const q = query(collection(db, 'products'));
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      if (data.length > 0) {
        setProducts(data);
      } else {
        const hasSeeded = localStorage.getItem('aura_seeded_products_v2');
        if (!hasSeeded) {
          const batch = writeBatch(db);
          PRODUCTS.forEach(p => {
            const ref = doc(db, 'products', p.id);
            batch.set(ref, { ...p, stock: 99, status: 'published' });
          });
          await batch.commit();
          localStorage.setItem('aura_seeded_products_v2', 'true');
        } else {
          setProducts([]);
        }
      }
    }, (error) => {
      console.warn("Firestore 'products' subscription failed:", error.message);
    });
    return () => unsubscribe();
  }, [isPreview]);

  // --- Actions ---
  const addClass = async (cls: ScheduledClass) => {
    await setDoc(doc(db, 'schedule', cls.id), cls);
  };

  const updateClass = async (updatedClass: ScheduledClass) => {
    await setDoc(doc(db, 'schedule', updatedClass.id), updatedClass);
  };

  const updateClassAttendees = async (classId: string, userId: string, status: 'checked_in') => {
    const cls = schedule.find(s => s.id === classId);
    if (!cls) return;
    const attendees = cls.attendees || [];
    const updatedAttendees = attendees.map(a => a.userId === userId ? { ...a, status } : a);
    await updateDoc(doc(db, 'schedule', classId), { attendees: updatedAttendees });
  };

  const deleteClass = async (id: string) => {
    await deleteDoc(doc(db, 'schedule', id));
  };

  const addProduct = async (product: Product) => {
    await setDoc(doc(db, 'products', product.id), product);
  };

  const updateProduct = async (updatedProduct: Product) => {
    await setDoc(doc(db, 'products', updatedProduct.id), updatedProduct);
  };

  const deleteProduct = async (id: string) => {
    await deleteDoc(doc(db, 'products', id));
  };

  const updateClassType = async (type: ClassType) => {
    setClassTypes(prev => prev.map(t => t.id === type.id ? type : t));
    await setDoc(doc(db, 'classTypes', type.id), type);
  };

  const addOrder = async (order: Order) => {
    const refId = localStorage.getItem('aura_ref_id');
    const orderWithRef = refId ? { ...order, referralId: refId } : order;
    await setDoc(doc(db, 'orders', order.id), orderWithRef);
  };

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    await updateDoc(doc(db, 'orders', id), { status });
  };

  const updateTeacherProfile = async (profile: Teacher) => {
    setTeacherProfile(profile);
    await setDoc(doc(db, 'settings', 'teacher'), profile);
  };

  const updateHomeHeroImages = async (urls: string[]) => {
    setHomeHeroImages(urls);
    await setDoc(doc(db, 'settings', 'hero'), { urls });
  };

  const updateUserRole = async (userId: string, role: 'student' | 'admin') => {
    await updateDoc(doc(db, 'users', userId), { role });
  };

  const updateUserCredits = async (userId: string, credits: number) => {
    await updateDoc(doc(db, 'users', userId), { credits });
  };

  const updateTheme = (id: string) => {
    setThemeId(id);
    setCustomColors(null); // Clear manual adjustments when switching themes
  };

  const updateThemeColors = (colors: ThemeConfig['colors']) => {
    setCustomColors(colors);
  };

  const saveCustomTheme = async (theme: ThemeConfig) => {
    const newCustomThemes = [...siteSettings.customThemes, theme];
    await updateSiteSettings({ customThemes: newCustomThemes });
    setThemeId(theme.id);
    setCustomColors(null);
  };

  const deleteCustomTheme = async (id: string) => {
    const newCustomThemes = siteSettings.customThemes.filter(t => t.id !== id);
    await updateSiteSettings({ customThemes: newCustomThemes });
    if (themeId === id) setThemeId('lake');
  };

  const updateSiteSettings = async (settings: Partial<{ showReferralLink: boolean; customThemes: ThemeConfig[] }>) => {
    const newSettings = { ...siteSettings, ...settings };
    setSiteSettings(newSettings);
    localStorage.setItem('siteSettings', JSON.stringify(newSettings));
    if (!isPreview) {
      await setDoc(doc(db, 'settings', 'site'), newSettings);
    }
  };

  const generatePersona = (tags: string[]) => {
    // Enhanced Simulation Logic: Pick from existing variations based on tag keywords
    const isFire = tags.some(t => t.includes('火') || t.includes('熱') || t.includes('陽') || t.includes('牡羊') || t.includes('獅子') || t.includes('流動') || t.includes('汗水') || t.includes('挑戰') || t.includes('強韌') || t.includes('力量'));
    const isPrecise = tags.some(t => t.includes('準') || t.includes('細') || t.includes('處女') || t.includes('艾揚格') || t.includes('正位') || t.includes('醫療') || t.includes('平衡') || t.includes('經典') || t.includes('矯正') || t.includes('科學'));
    const isEfficiency = tags.some(t => t.includes('ENTJ') || t.includes('效') || t.includes('邏輯') || t.includes('核心') || t.includes('皮拉提斯') || t.includes('器械') || t.includes('質感') || t.includes('阻力') || t.includes('爆發力'));
    const isHeal = tags.some(t => t.includes('癒') || t.includes('水') || t.includes('慢') || t.includes('舒') || t.includes('陰') || t.includes('經絡') || t.includes('放鬆') || t.includes('深層'));
    const isAerial = tags.some(t => t.includes('空') || t.includes('飛') || t.includes('夢幻') || t.includes('美感') || t.includes('輕盈'));

    // We'll re-order or select specific variants from our library based on these tags
    let variants = [...MARKETING_COPIES.slice(0, 5)].map((m, i) => ({
      id: i,
      hero: MARKETING_COPIES[i],
      about: ABOUT_VARIANTS[i],
      contactIntro: CONTACT_INTRO_VARIANTS[i]
    }));

    if (isFire) {
      // Move Fire variant (Slot 0) to front
      variants = [variants[0], variants[3], ...variants.slice(1, 3), variants[4]];
    } else if (isPrecise) {
      // Move Precise variant (Slot 1 or 4) to front
      variants = [variants[1], variants[4], variants[0], variants[2], variants[3]];
    } else if (isEfficiency) {
      // Move Efficiency/Pilates variant (Slot 2) to front
      variants = [variants[2], variants[1], variants[0], variants[3], variants[4]];
    } else if (isAerial) {
      // Aerial vibe - prioritize aesthetic/dreamy (Slot 3)
      variants = [variants[3], variants[0], variants[1], variants[2], variants[4]];
    } else if (isHeal) {
      // Heal vibe - prioritize Deep Ocean (Slot 4)
      variants = [variants[4], variants[3], variants[1], variants[0], variants[2]];
    }

    const newConfig = {
      tags,
      variants: variants as PersonaVariant[],
      lastGenerated: new Date().toISOString()
    };

    setPersona(newConfig);
    localStorage.setItem('persona', JSON.stringify(newConfig));

    // Auto-Theme suggestion logic
    if (isFire) setThemeId('sunset');
    else if (isEfficiency) setThemeId('zen');
    else if (isHeal) setThemeId('lavender');
    else if (isPrecise) setThemeId('earth');
    else if (isAerial) setThemeId('lake');
    else setThemeId('lake');
  };

  const updateSiteContent = async (content: Partial<SiteContent>) => {
    const newContent = { ...siteContent, ...content };
    setSiteContent(newContent);
    localStorage.setItem('siteContent', JSON.stringify(newContent));
    if (!isPreview) {
      await setDoc(doc(db, 'settings', 'content'), newContent); // Backup to firestore
    }
  };

  const addInquiry = async (inquiry: Inquiry) => {
    const newInquiries = [inquiry, ...inquiries];
    setInquiries(newInquiries);
    localStorage.setItem('inquiries', JSON.stringify(newInquiries));
    if (!isPreview) {
      await setDoc(doc(db, 'inquiries', inquiry.id), inquiry);
    }
  };

  const updateInquiryStatus = async (id: string, status: Inquiry['status']) => {
    const newInquiries = inquiries.map(i => i.id === id ? { ...i, status } : i);
    setInquiries(newInquiries);
    localStorage.setItem('inquiries', JSON.stringify(newInquiries));
    // Firestore update would go here
    if (!isPreview) {
      await updateDoc(doc(db, 'inquiries', id), { status });
    }
  };

  const resetData = () => {
    if (confirm('確定要結束目前的測試並清除快取嗎？')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <DataContext.Provider value={{
      schedule,
      products,
      orders,
      classTypes,
      teacherProfile,
      homeHeroImages,
      users,
      currentTheme: (customColors ? { id: 'manual', name: '自定義調整', colors: customColors } : (siteSettings.customThemes.find(t => t.id === themeId) || THEMES[themeId] || THEMES.lake)),
      persona,
      addClass,
      updateClass,
      updateClassAttendees,
      deleteClass,
      addProduct,
      updateProduct,
      deleteProduct,
      updateClassType,
      addOrder,
      updateOrderStatus,
      updateTeacherProfile,
      updateHomeHeroImages,
      updateUserRole,
      updateUserCredits,
      updateTheme,
      updateThemeColors,
      saveCustomTheme,
      deleteCustomTheme,
      updateSiteSettings,
      generatePersona,
      resetData,
      isPreview,
      siteSettings,
      siteContent,
      inquiries,
      addInquiry,
      updateInquiryStatus,
      deleteInquiry: async (id: string) => {
        const newInquiries = inquiries.filter(i => i.id !== id);
        setInquiries(newInquiries);
        localStorage.setItem('inquiries', JSON.stringify(newInquiries));
        if (!isPreview) {
          await deleteDoc(doc(db, 'inquiries', id));
        }
      },
      updateSiteContent
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
