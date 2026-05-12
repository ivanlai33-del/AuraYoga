export interface ClassSession {
    id: number;
    date: string;
    time: string;
    name: string;
    spots: number;
}

export interface Review {
    id: number;
    author: string;
    content: string;
    rating: number; // 1-5
}

export interface TeacherStats {
    students: number;
    hours: number;
    rating: number;
}

export interface ThemeStyles {
    name: string;
    bg: string;
    primary: string;
    accent: string;
    card: string;
    font: string;
}

export interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
}

export interface TeacherMicrositeData {
    id: string; // unique slug or ID
    themeId: 'serene' | 'vitality' | 'minimal';
    name: string;
    title: string;
    bio: string;
    location: string;
    image: string; // Hero image URL
    tags: string[];
    stats: TeacherStats;
    schedule: ClassSession[];
    reviews: Review[];
    products?: Product[];
    social: {
        instagram?: string;
        facebook?: string;
        website?: string;
    };
}
