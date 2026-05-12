import React from 'react';
import { Star } from 'lucide-react';
import { Review, ThemeStyles } from '../../types/microsite';

interface MicrositeReviewsProps {
    reviews: Review[];
    theme: ThemeStyles;
}

const MicrositeReviews: React.FC<MicrositeReviewsProps> = ({ reviews, theme }) => {
    return (
        <section>
            <h2 className="font-bold text-2xl mb-6">學員回饋</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
                {reviews.map(review => (
                    <div key={review.id} className={`min-w-[85%] ${theme.card} p-6 rounded-2xl shadow-sm snap-center`}>
                        <div className="flex gap-1 mb-2">
                            {[1, 2, 3, 4, 5].map(s => (
                                <Star
                                    key={s}
                                    size={12}
                                    className={s <= review.rating ? "text-yellow-400" : "text-gray-300"}
                                    fill={s <= review.rating ? "currentColor" : "none"}
                                />
                            ))}
                        </div>
                        <p className="text-gray-600 text-sm mb-4">"{review.content}"</p>
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gray-200"></div>
                            <span className="text-xs font-bold text-gray-400">{review.author}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MicrositeReviews;
