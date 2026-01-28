import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

interface WishlistEmptyStateProps {
    t: (key: string) => string;
}

const WishlistEmptyState: React.FC<WishlistEmptyStateProps> = ({ t }) => {
    return (
        <div className="min-h-screen pt-48 pb-32 bg-[#FDFCF8] flex items-center justify-center">
            <div className="text-center space-y-10 max-w-lg px-6">
                <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm border border-slate-50">
                    <Heart size={48} className="text-slate-100" />
                </div>
                <div className="space-y-4">
                    <h2 className="text-5xl font-serif font-light italic">{t('wishlistEmpty') || 'Barcha orzularingizni saqlang'}</h2>
                    <p className="text-slate-400 font-light leading-relaxed">Siz hali hech qanday mahsulotni sevimlilarga qo'shmadingiz. Katalogimizni o'rganing va o'zingizga yoqqan mebellarni saqlab qo'ying.</p>
                </div>
                <Link to="/catalog" className="inline-block px-12 py-5 bg-[#1A1A1A] text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full hover:bg-blue-600 transition-all">
                    {t('startShopping')}
                </Link>
            </div>
        </div>
    );
};

export default WishlistEmptyState;
