
import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'zh' | 'en' | 'ja' | 'ko';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, variantIndex?: number) => string;
}

const translations: Record<Language, any> = {
  zh: {
    nav: {
      about: '關於',
      classes: '課程',
      shop: '精品',
      contact: '聯絡',
      login: '登入',
      booking: '立即預約'
    },
    home: {
      hero: [
        { headline: "晨曦光譜", subline: "在流動的汗水中，找回那股純粹而熾熱的生命力。" },
        { headline: "極簡幾何", subline: "當身體回到正確的順位，呼吸與心靈才能獲得真正的自由。" },
        { headline: "流體雕塑", subline: "用最科學的邏輯，建構由內而外的堅韌支撐與優雅線條。" },
        { headline: "雲端漫步", subline: "放下地心引力的束縛，在輕盈中找回失落已久的飛翔本能。" },
        { headline: "深海沈澱", subline: "潛入意識的深處，在靜止中聽見身體最真實的聲音。" }
      ],
      features: {
        title: "生態系統",
        subtitle: "精心編織的每一個組件，皆為極大化教學專注力與學員黏著度而生。"
      }
    }
  },
  en: {
    nav: {
      about: 'About',
      classes: 'Classes',
      shop: 'Boutique',
      contact: 'Contact',
      login: 'Login',
      booking: 'Book Now'
    },
    home: {
      hero: [
        { headline: "Solar Spectrum", subline: "Find that pure and intense vitality in the flow of sweat." },
        { headline: "Minimalist Geometry", subline: "When the body returns to its correct alignment, breath and soul gain true freedom." },
        { headline: "Fluid Sculpture", subline: "Build resilient support and elegant lines from the inside out with scientific logic." },
        { headline: "Cloud Walk", subline: "Release the constraints of gravity and rediscover your long-lost instinct to fly in lightness." },
        { headline: "Deep Ocean", subline: "Dive into the depths of consciousness and hear the body's truest voice in stillness." }
      ],
      features: {
        title: "The Ecosystem",
        subtitle: "Every component is woven to maximize teacher focus and student retention."
      }
    }
  },
  ja: {
    nav: {
      about: 'について',
      classes: 'クラス',
      shop: 'ブティック',
      contact: '連絡先',
      login: 'ログイン',
      booking: '今すぐ予約'
    },
    home: {
      hero: [
        { headline: "ソーラースペクトル", subline: "流れる汗の中で、純粋で激しい生命力を取り戻す。" },
        { headline: "ミニマリスト・ジオメトリー", subline: "体が正しいアライメントに戻るとき、呼吸と魂は真の自由を得る。" },
        { headline: "流體彫刻", subline: "科学的な論理で、内側から強靭な支えと優雅なラインを構築する。" },
        { headline: "クラウドウォーク", subline: "重力の束縛を解き放ち、軽やかさの中で忘れかけていた飛翔の本能を取り戻す。" },
        { headline: "ディープオーシャン", subline: "意識の深淵に潜り、静寂の中で体の最も真実な声を聞く。" }
      ],
      features: {
        title: "エコシステム",
        subtitle: "すべてのコンポーネントは、教師の集中力と生徒の維持を最大化するために織り込まれています。"
      }
    }
  },
  ko: {
    nav: {
      about: '소개',
      classes: '클래스',
      shop: '부티크',
      contact: '문의',
      login: '로그인',
      booking: '지금 예약'
    },
    home: {
      hero: [
        { headline: "태양의 스펙트럼", subline: "흐르는 땀 속에서 순수하고 강렬한 생명력을 되찾으세요." },
        { headline: "미니멀리스트 기하학", subline: "몸이 바른 정렬로 돌아갈 때, 호흡과 영혼은 진정한 자유를 얻습니다." },
        { headline: "유체 조각", subline: "과학적인 논리로 내면에서부터 강인한 지지와 우아한 라인을 구축하세요." },
        { headline: "클라우드 워크", subline: "중력의 속박을 풀고 가벼움 속에서 잊고 있던 비행 본능을 되찾으세요." },
        { headline: "딥 오션", subline: "의식의 심연으로 잠수하여 정적 속에서 몸의 가장 진실한 목소리를 들어보세요." }
      ],
      features: {
        title: "에코시스템",
        subtitle: "모든 구성 요소는 강사의 집중력과 수강생 유지율을 극대화하도록 설계되었습니다."
      }
    }
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('aura_lang') as Language) || 'zh';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('aura_lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-TW' : lang;
  };

  const t = (key: string, variantIndex?: number): any => {
    const keys = key.split('.');
    let result = translations[language];
    for (const k of keys) {
      result = result?.[k];
    }
    
    if (Array.isArray(result) && variantIndex !== undefined) {
      return result[variantIndex % result.length];
    }
    
    return result || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
