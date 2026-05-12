import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { ThemeStyles } from '../../types/microsite';

interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
}

interface MicrositeProductsProps {
    teacherName: string;
    products?: Product[];
    theme: ThemeStyles;
}

const MicrositeProducts: React.FC<MicrositeProductsProps> = ({ teacherName, products, theme }) => {
    // Default mock products if none provided
    const displayProducts = products || [
        { id: 1, name: '天然橡膠瑜珈墊', price: 1280, image: 'https://images.unsplash.com/photo-1592432678010-aec51987caca?q=80&w=800&auto=format&fit=crop' },
        { id: 2, name: '冥想薰衣草眼枕', price: 450, image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=800&auto=format&fit=crop' },
    ];

    return (
        <section>
            <h2 className="font-bold text-2xl mb-6 flex items-center gap-2">
                <ShoppingBag size={24} className={theme.accent} />
                <span>{teacherName} 嚴選</span>
            </h2>
            <div className="grid grid-cols-2 gap-4">
                {displayProducts.map(product => (
                    <div key={product.id} className={`${theme.card} rounded-2xl overflow-hidden shadow-sm group cursor-pointer hover:shadow-md transition-all`}>
                        <div className="aspect-square relative overflow-hidden">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className={`absolute bottom-0 right-0 p-2 ${theme.primary} text-white rounded-tl-xl translate-y-full group-hover:translate-y-0 transition-transform`}>
                                <ArrowRight size={16} />
                            </div>
                        </div>
                        <div className="p-3">
                            <h3 className="font-bold text-gray-800 text-sm mb-1">{product.name}</h3>
                            <div className={`text-xs font-bold ${theme.accent}`}>${product.price}</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MicrositeProducts;
