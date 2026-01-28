import React from 'react';
import { User, Star } from 'lucide-react';

interface Review {
    id: number;
    user: string;
    date: string;
    rating: number;
    comment: string;
    likes: number;
}

interface ProductReviewsProps {
    reviews: Review[];
}

const ProductReviews: React.FC<ProductReviewsProps> = ({ reviews }) => {
    return (
        <div className="lg:col-span-5 space-y-16">
            <div className="flex justify-between items-baseline">
                <h3 className="text-4xl font-serif font-light italic">Mijozlarimizdan</h3>
                <button className="text-[9px] font-black uppercase tracking-widest text-blue-600 hover:underline">Review qoldirish</button>
            </div>
            <div className="space-y-8">
                {reviews.map(rev => (
                    <div key={rev.id} className="p-8 bg-white rounded-[2.5rem] border border-slate-50 shadow-sm space-y-6">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400"><User size={24} /></div>
                                <div><h4 className="text-sm font-black">{rev.user}</h4><p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">{rev.date}</p></div>
                            </div>
                            <div className="flex text-yellow-500">
                                {[...Array(5)].map((_, i) => <Star key={i} size={10} fill={i < rev.rating ? "currentColor" : "none"} />)}
                            </div>
                        </div>
                        <p className="text-sm font-light text-slate-500 leading-relaxed italic">"{rev.comment}"</p>
                    </div>
                ))}
            </div>
            <button className="w-full py-6 bg-slate-100 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-3xl hover:bg-slate-900 hover:text-white transition-all">Barcha sharhlarni ko'rish</button>
        </div>
    );
};

export default ProductReviews;
