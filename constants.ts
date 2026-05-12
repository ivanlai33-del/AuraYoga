
import { ClassType, Product, ScheduledClass, Teacher, MarketingCopy, MembershipPlan, ThemeConfig } from './types';

export const MARKETING_COPIES: MarketingCopy[] = [
  {
    headline: "晨曦光譜 (Solar Spectrum)",
    subline: "在流動的汗水中，找回那股純粹而熾熱的生命力。"
  },
  {
    headline: "極簡幾何 (Minimalist Geometry)",
    subline: "當身體回到正確的順位，呼吸與心靈才能獲得真正的自由。"
  },
  {
    headline: "流體雕塑 (Fluid Sculpture)",
    subline: "用最科學的邏輯，建構由內而外的堅韌支撐與優雅線條。"
  },
  {
    headline: "雲端漫步 (Cloud Walk)",
    subline: "放下地心引力的束縛，在輕盈中找回失落已久的飛翔本能。"
  },
  {
    headline: "深海沈澱 (Deep Ocean)",
    subline: "潛入意識的深處，在靜止中聽見身體最真實的聲音。"
  }
];



// 5 Variations for Shop Introduction
export const SHOP_VARIANTS = [
  "這裡的每一件商品，都是 AuraYoga 致力於提供的高品質輔具與嚴選好物。我們深信工欲善其事，必先利其器。讓練習不只是在教室，更將這份質感與舒適延伸至您的居家生活。",
  "選物，是一種生活態度的延伸。在 AuraYoga 嚴選，沒有華而不實的裝飾，只有最禁得起考驗的耐用輔具。就像我們的瑜伽練習一樣，樸實、精準，卻能帶給身心最大的支持與穩定。",
  "不管那塊止滑度滿分的瑜伽墊，還是那條擦了無數次汗水的毛巾，都是 AuraYoga 嚴選的「神隊友」。好的裝備能讓你在墊子上的每一刻都更專注、更享受。",
  "「美感」也是瑜伽練習的一部分！誰說運動不能時尚？AuraYoga 特別挑選了兼具機能與顏值的單品，讓你在揮灑汗水的同時，依然自信迷人。穿上喜歡的衣服，心情好了，練習自然就順了！",
  "我們深信，物品擁有能量。AuraYoga 嚴選的每一項產品，都承載著我們對品質的堅持與對瑜伽的熱愛。希望能透過這些好物，陪伴你在自我探索的旅程中，走得更長、更遠、更舒適。"
];

// 5 Variations for Contact Intro
export const CONTACT_INTRO_VARIANTS = [
  "AuraYoga 期待能與更多瑜伽導師分享品牌增能的美好！無論是專業版功能諮詢還是跨界合作，都歡迎來感受這份熱情如火的生命力，讓我們一起創造更多可能。",
  "想為您的個人品牌注入滿滿的活力嗎？AuraYoga 最擅長用技術點燃您的品牌能量！讓我們一起挑戰極限，在數位工具中找回教學的最佳狀態。",
  "每一個合作，都是一次突破的機會。無論是專屬功能定製或品牌推廣，AuraYoga 都準備好與您一起創造無限可能，不僅專業，更有衝勁！",
  "別給想像力設限！AuraYoga 喜歡挑戰，也熱愛各種跨界合作。如果您有大膽有趣的想法，歡迎來信告訴我，我們一起讓它發生。",
  "瑜伽不只是運動，更是連結人與人的橋樑。AuraYoga 期待將這份溫暖與技術帶到您的品牌經營中，期待與您相遇，一起變得更強大。"
];

// 5 Variations for Teacher Bio
export const ABOUT_VARIANTS: { title: string; content: string }[] = [
  {
    title: "光與熱的傳遞者",
    content: "我的課堂是一場關於能量的祭典。我不追求完美的體式，我追求的是你眼中重新燃起的光。透過動態的流動與呼吸的催化，我們將體內的濕氣與沈重蒸發，留下最純淨、最耀眼的自己。在這裡，請允許自己像太陽一樣，毫無保留地釋放生命力。"
  },
  {
    title: "身體的精密建築師",
    content: "瑜伽不是柔軟度的展現，而是對身體控制權的收回。我著迷於人體的精妙結構，在我的課堂上，我們慢下來，細細打磨每一個微小的角度。透過極致的專注與正位，你將在限制中找到最大的空間。這是一場關於「精準」的藝術，也是一場對自我的深度掃描。"
  },
  {
    title: "理性與力量的修煉者",
    content: "我不談虛無縹緲的靈性，我談肌肉的走向與核心的穩定。這是一場關於「效率」的修煉。透過精準的阻力訓練與核心控制，我們剝除多餘的雜訊，只留下最洗鍊、最有力度的線條與自信。在這裡，每一滴汗水都有意義，每一次顫抖都是蛻變的證明。"
  },
  {
    title: "漂浮在雲端的夢想家",
    content: "地心引力是我們最大的束縛，但也正因如此，「飛翔」才顯得如此珍貴。我的教學風格融合了舞蹈的優雅與瑜伽的穩定，帶領你在掛布的支撐下，體驗從未有過的輕盈。當身體離開地面，心靈也能暫時抽離塵世的喧囂，在這片屬於你的微小天空中，找回純粹的快樂。"
  },
  {
    title: "深海裡的靈魂伴侶",
    content: "在這個喧囂的世界，「靜止」成了一種奢侈。我是那個願意陪你慢下來的人。在陰瑜伽的長時間停留中，我們不與身體對抗，而是學習臣服與接納。就像潛入深海，外在的波濤都變得遙遠，只剩下呼吸與心跳的聲音。在那裡，你會遇見最真實、最柔軟的自己。"
  }
];

// UPDATED: CLASS CATEGORIES & TAGS DEFINITION
export const CLASS_CATEGORIES = {
  yoga: {
    id: 'yoga',
    name: '瑜伽 (Yoga)',
    types: [
      { id: 'hatha', name: '哈達瑜伽 (Hatha)', tags: ['關於平衡的練習', '#經典', '#平衡', '#入門', '#呼吸', '#身心合一'] },
      { id: 'vinyasa', name: '流瑜伽 (Vinyasa)', tags: ['在汗水中冥想', '#流動', '#汗水', '#活力', '#心肺', '#動態冥想'] },
      { id: 'yin', name: '陰瑜伽 (Yin)', tags: ['與身體深層對話', '#靜', '#陰性能量', '#經絡療癒', '#筋膜', '#深層放鬆'] },
      { id: 'iyengar', name: '艾揚格瑜伽 (Iyengar)', tags: ['追求極致精準', '#醫療級', '#專業', '#精確', '#輔具應用', '#正位'] },
      { id: 'ashtanga', name: '阿斯坦加 (Ashtanga)', tags: ['挑戰意志力的修煉', '#挑戰', '#紀律', '#強韌', '#力量', '#傳統序列'] },
      { id: 'aerial', name: '空中瑜伽 (Aerial)', tags: ['在空中飛翔', '#夢幻', '#美感', '#社群分享', '#核心', '#抗地心引力'] }
    ]
  },
  pilates: {
    id: 'pilates',
    name: '皮拉提斯 (Pilates)',
    types: [
      { id: 'mat_pilates', name: '墊上皮拉提斯 (Mat)', tags: ['隨時隨地的核心鍛鍊', '#簡約', '#隨時隨地', '#核心', '#腹肌', '#體態雕塑'] },
      { id: 'reformer', name: '器械皮拉提斯 (Reformer)', tags: ['結合機械美學的精準訓練', '#高端', '#器械美學', '#韓系質感', '#阻力訓練', '#全身整合'] },
      { id: 'cadillac', name: '凱迪拉克 (Cadillac)', tags: ['全方位的物理治療級訓練', '#專業復健', '#精確', '#高端', '#懸吊', '#脊椎健康'] },
      { id: 'wunda_chair', name: '穩定椅 (Wunda Chair)', tags: ['挑戰平衡極限', '#運動表現', '#進階', '#平衡', '#爆發力', '#下肢強化'] },
      { id: 'clinical', name: '臨床皮拉提斯 (Clinical)', tags: ['科學化的復健矯正', '#醫療', '#科學', '#矯正', '#術後復健', '#姿勢改善'] }
    ]
  }
};

// UPDATED CLASS TYPES
export const CLASS_TYPES: ClassType[] = [
  // ... (keep class types)
  {
    id: 'hatha',
    name: '哈達瑜伽 (Hatha)',
    description: '最基礎、節奏緩慢，強調體位法與呼吸的平衡。適合初學者建立身體覺知。',
    difficulty: 'Beginner',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'bg-accent-green',
    price: 500,
    memberPrice: 400,
    primaryCategory: 'Yoga',
    tags: ['#經典', '#平衡', '#入門']
  },
  {
    id: 'vinyasa',
    name: '流瑜伽 (Vinyasa)',
    description: '動作如流水般連貫，結合呼吸，運動強度較大。適合喜歡流汗與動態練習的學員。',
    difficulty: 'Intermediate',
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'bg-primary-200',
    price: 600,
    memberPrice: 500,
    primaryCategory: 'Yoga',
    tags: ['#流動', '#汗水', '#活力']
  },
  {
    id: 'yin',
    name: '陰瑜伽 (Yin)',
    description: '強烈推薦結合易經概念。保持動作 3-5 分鐘，深層伸展筋膜與經絡，適合需要深層放鬆的族群。',
    difficulty: 'All Levels',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'bg-accent-lavender',
    price: 550,
    memberPrice: 450,
    primaryCategory: 'Yoga',
    tags: ['#靜', '#陰性能量', '#經絡療癒']
  },
  {
    id: 'iyengar',
    name: '艾揚格瑜伽 (Iyengar)',
    description: '極度強調動作精準度，會使用大量輔具（磚、帶、椅子）。適合想要改善體態與精進體式細節的學員。',
    difficulty: 'Specialized',
    duration: '90 min',
    image: 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'bg-primary-300',
    price: 800,
    memberPrice: 700,
    primaryCategory: 'Yoga',
    tags: ['#醫療級', '#專業', '#精確']
  },
  {
    id: 'aerial',
    name: '空中瑜伽 (Aerial)',
    description: '利用掛布在空中進行，視覺張力極強。能鍛鍊核心力量並享受飛翔的樂趣，非常適合拍攝美照。',
    difficulty: 'Intermediate',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'bg-accent-pink',
    price: 900,
    memberPrice: 800,
    primaryCategory: 'Yoga',
    tags: ['#夢幻', '#美感', '#社群分享']
  },
  {
    id: 'mat_pilates',
    name: '墊上皮拉提斯 (Mat)',
    description: '僅需墊子，利用自身重量訓練核心。強調核心控制與肌肉耐力，是居家練習的最佳選擇。',
    difficulty: 'All Levels',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'bg-gray-100',
    price: 500,
    memberPrice: 400,
    primaryCategory: 'Pilates',
    tags: ['#簡約', '#隨時隨地', '#核心']
  },
  {
    id: 'reformer',
    name: '器械皮拉提斯 (Reformer)',
    description: '使用「核心床」，透過彈簧阻力進行訓練。能更精準地鍛鍊特定肌群，改善姿勢並雕塑線條。',
    difficulty: 'Specialized',
    duration: '55 min',
    image: 'https://images.unsplash.com/photo-1620188467120-5042ed1eb5da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'bg-primary-100',
    price: 1200,
    memberPrice: 1000,
    primaryCategory: 'Pilates',
    tags: ['#高端', '#器械美學', '#韓系質感']
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  // ... (keep membership plans)
  {
    id: 'class_pack_10',
    name: '10 堂課券',
    enName: '10 Class Pass',
    price: 4500,
    description: '彈性自由，適合工作繁忙的妳',
    features: ['10 點數 (使用期限 3 個月)', '可預約所有常態課程', '免綁約，想來就來'],
    color: 'bg-white',
    type: 'credits',
    credits: 10,
    popular: true,
  },
  {
    id: 'monthly',
    name: '月票方案',
    enName: 'Monthly Pass',
    price: 3200,
    description: '短期練習，密集衝刺',
    features: ['30 天無限次數上課', '免費使用瑜伽墊', '線上預約優先權'],
    color: 'bg-white',
    type: 'subscription',
  },
  {
    id: 'quarterly',
    name: '季票方案',
    enName: 'Quarterly Pass',
    price: 8800,
    description: '養成習慣，穩定身心',
    features: ['90 天無限次數上課', '包含所有工作坊優惠', '親友體驗券 1 張'],
    color: 'bg-accent-green/30',
    type: 'subscription',
  },
  {
    id: 'yearly',
    name: '年票方案',
    enName: 'Yearly Pass',
    price: 32000,
    description: '深度投入，煥然一新',
    features: ['365 天無限次數上課', '專屬置物櫃', 'Aura Yoga 品牌瑜伽墊乙張', '親友體驗券 3 張'],
    color: 'bg-white',
    type: 'subscription',
  },
];

// UPDATED SCHEDULE: 5 Aura Yoga Classes
export const SCHEDULE: ScheduledClass[] = [
  { id: 'aura_c1', classTypeId: 'beginner', date: '2025-11-20', time: '10:00', instructor: 'Aura', spots: 8, capacity: 15, image: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 500 },
  { id: 'aura_c2', classTypeId: 'intermediate', date: '2025-11-20', time: '18:30', instructor: 'Aura', spots: 5, capacity: 15, image: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 600 },
  { id: 'aura_c3', classTypeId: 'barre', date: '2025-11-21', time: '12:00', instructor: 'Aura', spots: 10, capacity: 12, image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 800 },
  { id: 'aura_c4', classTypeId: 'prenatal', date: '2025-11-22', time: '14:00', instructor: 'Alice', spots: 6, capacity: 10, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 800 },
  { id: 'aura_c5', classTypeId: 'trial', date: '2025-11-23', time: '10:00', instructor: 'Aura', spots: 15, capacity: 20, image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 300 },
];

// UPDATED PRODUCTS: 3 Aura Yoga Products
export const PRODUCTS: Product[] = [
  {
    id: 'prod_mat',
    name: 'Aura Pro Grip 專業瑜伽墊',
    price: 3280,
    memberPrice: 2800,
    category: 'Equipment',
    image: 'https://images.unsplash.com/photo-1591258673752-6bd4482dc1b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1591258673752-6bd4482dc1b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    description: '極致止滑，穩定支撐。採用天然橡膠材質，雷射雕刻順位線，輔助您在體式中找到正確的正位。Aura 老師親身測試一年，強力推薦。',
    stock: 50,
    status: 'published',
    weight: '2.5kg',
    shippingCost: 120,
    dimensions: '183x68cm',
    availableSizes: ['Standard']
  },
  {
    id: 'prod_block',
    name: 'Aura Cork Block 軟木瑜伽磚',
    price: 680,
    memberPrice: 550,
    category: 'Equipment',
    image: 'https://images.unsplash.com/photo-1593165383501-1184a433f52a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1593165383501-1184a433f52a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    description: '高密度軟木材質，提供穩定且舒適的支撐。邊緣圓弧導角設計，手感溫潤不刮手。是進階練習與輔助開展的最佳夥伴。',
    stock: 80,
    status: 'published',
    weight: '0.5kg',
    shippingCost: 80,
    dimensions: '23x15x7.6cm',
  },
  {
    id: 'prod_strap',
    name: 'Aura Stretch 伸展瑜伽繩',
    price: 450,
    memberPrice: 350,
    category: 'Equipment',
    image: 'https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    images: ['https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    description: '加厚純棉織帶，親膚耐用。搭配雙D環扣設計，長度可自由調整。幫助您安全地加深伸展幅度，突破柔軟度瓶頸。',
    stock: 100,
    status: 'published',
    weight: '0.2kg',
    shippingCost: 60,
    dimensions: '250cm',
  }
];

export const AURA_PROFILE: Teacher = {
  id: 'aura_official',
  name: 'AuraYoga 官方',
  title: 'Your Yoga Brand Partner',
  bio: 'AuraYoga 是專為瑜伽導師打造的數位品牌夥伴。我們提供 AI 形象照生成、智慧配色設計與全方位學員管理工具，助力每一位導師從零到一建立屬於自己的數位工作室。我們相信，當技術與瑜伽結合，您的教學影響力將無遠弗屆。',
  image: 'assets/images/teacher-portrait.jpg',
  specialties: ['SaaS Solutions', 'AI Branding', 'Yoga Management'],
};

// UPDATED CONTACT INFO: Mock/Random Data
export const CONTACT_INFO = {
  phone: '0988-555-123',
  address: '台北市大安區和平東路二段 101 號 3 樓',
  email: 'hello@aurayoga.space',
  line: '@aurayoga_tw',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=台北市大安區和平東路二段101號'
};

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/aurayoga.tw',
  instagram: 'https://instagram.com/aurayoga.tw',
  threads: 'https://threads.net/@aurayoga.tw',
  youtube: 'https://youtube.com/@aurayoga',
  line: 'https://line.me/ti/p/@aurayoga_tw'
};
export const THEMES: Record<string, ThemeConfig> = {
  lake: {
    id: 'lake',
    name: '純淨湖泊 (Pure Lake)',
    colors: {
      primary: '#5C504A',
      secondary: '#F7F5F2',
      accent: '#D0DDD7',
      text: '#5B4D45',
      bg: '#F7F5F2',
      aiPortrait: '#5C504A',
      aiPersona: '#D0DDD7'
    }
  },
  zen: {
    id: 'zen',
    name: '曜石禪風 (Zen Obsidian)',
    colors: {
      primary: '#1A1A1A',
      secondary: '#D4AF37', // Gold
      accent: '#2C2C2C',
      text: '#FFFFFF',
      bg: '#121212',
      aiPortrait: '#A5A58D',
      aiPersona: '#D4AF37'
    }
  },
  sunset: {
    id: 'sunset',
    name: '夕陽熱血 (Sunset Vitality)',
    colors: {
      primary: '#FF6B6B',
      secondary: '#FFE66D',
      accent: '#FF8E72',
      text: '#4E2A1E',
      bg: '#FFFDF5',
      aiPortrait: '#FF6B6B',
      aiPersona: '#FFE66D'
    }
  },
  lavender: {
    id: 'lavender',
    name: '薰衣草療癒 (Lavender Solace)',
    colors: {
      primary: '#9B9BFF',
      secondary: '#E0E0FF',
      accent: '#B8B8FF',
      text: '#3D3D5C',
      bg: '#F8F8FF',
      aiPortrait: '#9B9BFF',
      aiPersona: '#B8B8FF'
    }
  },
  earth: {
    id: 'earth',
    name: '大地本源 (Earth Origin)',
    colors: {
      primary: '#6B705C',
      secondary: '#FFE8D6',
      accent: '#A5A58D',
      text: '#3F4238',
      bg: '#FBF5F0',
      aiPortrait: '#6B705C',
      aiPersona: '#A5A58D'
    }
  }
};

export const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'F'];
