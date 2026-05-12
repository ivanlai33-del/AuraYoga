
export interface ProductDesign {
  name: string;
  image: string;
}

export interface ClassType {
  id: string;
  name: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels' | 'Specialized' | 'Trial';
  duration: string;
  image: string;
  color: string;
  price: number; // New: Base price
  memberPrice?: number; // New: Member specific price
  primaryCategory?: 'Yoga' | 'Pilates' | 'Meditation' | 'Strength'; // New: Broad category
  tags?: string[]; // New: AI generation tags
}

export interface Attendee {
  userId: string;
  userName: string;
  status: 'booked' | 'checked_in' | 'cancelled' | 'noshow';
  joinedAt: string;
}

export interface ScheduledClass {
  id: string;
  classTypeId: string;
  date: string;
  time: string;
  instructor: string;
  spots: number;
  capacity: number;
  image?: string;
  attendees?: Attendee[];
  price?: number; // New: Override price for specific session
  memberPrice?: number; // New: Override member price
  tenant_id?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  memberPrice?: number; // New: Explicit member price
  category: string;
  image: string;
  images: string[];
  designs?: ProductDesign[];
  sizeChart?: string;
  description: string;
  stock: number;
  status: 'published' | 'draft' | 'out_of_stock';
  weight?: string;
  dimensions?: string;
  volume?: string;
  shippingCost: number;
  availableSizes?: string[];
  tenant_id?: string;
}

export interface Teacher {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
  specialties: string[];
}

export interface MarketingCopy {
  headline: string;
  subline: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  enName: string;
  price: number;
  description: string;
  features: string[];
  color: string;
  popular?: boolean;
  type: 'subscription' | 'credits';
  credits?: number;
}

export interface PointTransaction {
  id: string;
  date: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
}

export interface BillingRecord {
  id: string;
  date: string;
  amount: number;
  planName: string;
  status: 'paid' | 'failed' | 'refunded';
  invoiceUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'student' | 'admin';
  credits: number;
  pointHistory: PointTransaction[];
  activePlan?: string;
  bookings: string[];
  social?: {
    instagram?: string;
    facebook?: string;
    website?: string;
  };
  // New Profile Fields
  phone?: string;
  address?: string;
  birthday?: string;
  lineId?: string;
  // Referral & Achievement System
  referredBy?: string;
  referredStudents?: string[];
  referralCount?: number;
  annualReferralCount?: number;
  partnerLevel?: 'Basic' | 'Silver' | 'Gold' | 'Diamond';
  // Subscription & Billing
  subscriptionStatus?: 'active' | 'expired' | 'cancelled';
  subscriptionEndDate?: string;
  autoRenew?: boolean;
  billingHistory?: BillingRecord[];
  totalSpent?: number; // New: LTV tracking
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'line';
  message: string;
}

// Order Related Types
export interface Address {
  recipient: string;
  phone: string;
  city: string;
  district: string;
  detail: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  variant?: { style?: string; size?: string };
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number; // Actual paid amount
  subtotal?: number; // New: Original amount before discount
  discountApplied?: number; // New: Amount saved
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled';
  paymentMethod: 'line_pay' | 'credit_card';
  shippingMethod: 'home_delivery' | 'store_pickup';
  shippingAddress?: Address;
  createdAt: string;
  tenant_id?: string;
  referralId?: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    bg: string;
    aiPortrait?: string; // New: Color for AI Portrait Lab tools
    aiPersona?: string;  // New: Color for AI Persona/Copywriting tools
  };
}

export interface PersonaVariant {
  id: number;
  hero: MarketingCopy;
  about: {
    title: string;
    content: string;
  };
  contactIntro: string;
}

export interface PersonaConfig {
  tags: string[];
  variants: PersonaVariant[];
  lastGenerated: string;
}

export interface SchedulingInsight {
  id: string;
  type: 'popular' | 'underrated' | 'growth' | 'time_slot';
  title: string;
  advice: string;
  score: number; // 0-100 rating
  impact: 'high' | 'medium' | 'low';
  actionLabel?: string;
}

declare global {
  interface Window {
    liff: any;
  }
}

export interface SiteContent {
  home: {
    title: string;
    subtitle: string;
    headline?: string; // New: Manual headline for Edit Mode
    subline?: string; // New: Manual subline for Edit Mode
    heroImage: string;
  };
  about: {
    bio: string;
    philosophy: string;
    title?: string; // New: Manual bio title
    content?: string; // New: Manual bio content
    images: string[];
  };
  contact: {
    intro: string;
    backgroundImage?: string; // New: Custom background
    options?: Record<string, boolean>; // New: Visibility toggles for cooperation types
    locations?: Array<{ id: string; name: string; address: string; link: string }>; // New: Private tutor locations
    info?: { // New: Editable Contact Info
      phone: string;
      address: string;
      email: string;
      line: string;
      googleMapsUrl: string;
    };
    socialLinks: {
      instagram?: string;
      facebook?: string;
      line?: string;
    };
  };
  shop: {
    title: string;
    subtitle: string;
  };
  portal?: {
    heroHeadline: string;
    heroSubline: string;
    heroImage: string;
    featuresHeadline: string;
    featuresSubline: string;
  };
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  instagram?: string;
  line?: string;
  subject?: string;
  message: string;
  type: 'general' | 'cooperation' | 'private_class';
  status: 'new' | 'contacted' | 'resolved';
  createdAt: string;
}

export { };
