import React from 'react';

interface WishlistHeaderProps {
    t: (key: string) => string;
    count: number;
}

const WishlistHeader: React.FC<WishlistHeaderProps> = ({ t, count }) => {
    return (
        <header className="mb-20 flex flex-col md:flex-row justify-between items-baseline gap-8 border-b border-slate-100 pb-10">
            <h1 className="text-7xl font-serif font-light italic tracking-tight">{t('wishlist')}</h1>
            <p className="text-slate-400 font-medium tracking-[0.3em] uppercase text-[9px]">{count} ta saqlangan model</p>
        </header>
    );
};

export default WishlistHeader;
