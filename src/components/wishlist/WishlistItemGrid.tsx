import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag } from 'lucide-react';
import { Product } from '../../types/types';

interface WishlistItemGridProps {
    wishlist: Product[];
    lang: string;
    toggleWishlist: (p: Product) => void;
    addToCart: (p: Product) => void;
}

const WishlistItemGrid: React.FC<WishlistItemGridProps> = (props) => {
    const { wishlist, lang, toggleWishlist, addToCart } = props;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {wishlist.map((item) => (
                <div key={item.id} className="group bg-white p-6 rounded-[3rem] border border-slate-50 shadow-sm hover:shadow-xl transition-all space-y-6">
                    <div className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-slate-50 border border-slate-50">
                        <img src={item.images[0]} alt={item.name[lang as any]} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                        <button
                            onClick={() => toggleWishlist(item)}
                            className="absolute top-6 right-6 p-4 bg-red-500 text-white rounded-2xl shadow-xl hover:bg-red-600 transition-all"
                        >
                            <Trash2 size={20} />
                        </button>
                    </div>
                    <div className="space-y-4">
                        <div className="px-2">
                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-300 mb-1">{item.category}</p>
                            <Link to={`/product/${item.id}`} className="block text-2xl font-black text-slate-800 hover:text-blue-600 transition-colors truncate tracking-tighter">
                                {item.name[lang as any]}
                            </Link>
                        </div>
                        <div className="flex justify-between items-center bg-slate-50 p-5 rounded-[2rem]">
                            <div className="flex flex-col">
                                <span className="text-xl font-black text-blue-600 leading-none">{item.price.toLocaleString('uz-UZ')}</span>
                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">UZS</span>
                            </div>
                            <button
                                onClick={() => { addToCart(item); alert('Savatga qo\'shildi'); }}
                                className="p-4 bg-slate-900 text-white rounded-2xl shadow-xl hover:bg-blue-600 active:scale-95 transition-all"
                            >
                                <ShoppingBag size={22} />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default WishlistItemGrid;
