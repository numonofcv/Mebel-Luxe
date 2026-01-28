import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Scale, ShoppingBag, Layers } from 'lucide-react';
import { Product } from '../../types/types';
import { Language } from '../../types/types';

interface ProductGridProps {
    viewMode: 'grid' | 'list';
    filteredProducts: Product[];
    lang: Language;
    toggleWishlist: (p: Product) => void;
    isInWishlist: (id: string) => boolean;
    toggleCompare: (id: string) => void;
    compareIds: string[];
}

const ProductGrid: React.FC<ProductGridProps> = (props) => {
    const { viewMode, filteredProducts, lang, toggleWishlist, isInWishlist, toggleCompare, compareIds } = props;

    if (filteredProducts.length === 0) {
        return (
            <div className="py-64 text-center space-y-10 bg-white rounded-[4rem] border border-slate-100 shadow-sm">
                <Layers size={100} className="mx-auto text-slate-50" strokeWidth={0.5} />
                <h3 className="text-4xl font-black text-slate-200 tracking-tight">Katalogda bunday mahsulot topilmadi</h3>
            </div>
        );
    }

    return (
        <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' : 'grid-cols-1 gap-6'}`}>
            {filteredProducts.map((prod) => (
                <div key={prod.id} className={`marketplace-card group bg-white border border-slate-100 p-4 rounded-[2.5rem] ${viewMode === 'list' ? 'flex flex-col md:flex-row gap-8 items-center' : ''}`}>
                    <Link to={`/product/${prod.id}`} className={`block relative overflow-hidden rounded-[2rem] bg-slate-50 ${viewMode === 'grid' ? 'aspect-square mb-6' : 'md:w-64 aspect-square flex-shrink-0'}`}>
                        <img src={prod.images[0]} alt={prod.name[lang]} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
                        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                            <button
                                onClick={(e) => { e.preventDefault(); toggleWishlist(prod); }}
                                className={`p-3 backdrop-blur-md rounded-2xl shadow-sm transition-all ${isInWishlist(prod.id) ? 'bg-red-500 text-white' : 'bg-white/90 text-slate-300 hover:text-red-500'}`}
                            >
                                <Heart size={18} fill={isInWishlist(prod.id) ? "currentColor" : "none"} />
                            </button>
                            <button
                                onClick={(e) => { e.preventDefault(); toggleCompare(prod.id); }}
                                className={`p-3 backdrop-blur-md rounded-2xl shadow-sm transition-all ${compareIds.includes(prod.id) ? 'bg-blue-600 text-white' : 'bg-white/90 text-slate-300 hover:text-blue-600'}`}
                            >
                                <Scale size={18} />
                            </button>
                        </div>
                    </Link>
                    <div className={`space-y-4 flex-grow ${viewMode === 'list' ? 'pr-4' : 'px-2'}`}>
                        <div className="space-y-1">
                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-300">{prod.category}</p>
                            <Link to={`/product/${prod.id}`} className="block text-2xl font-black text-slate-800 hover:text-blue-600 transition-colors leading-tight">{prod.name[lang]}</Link>
                            <p className="text-[10px] font-bold text-blue-500/80 uppercase tracking-widest">{prod.material[lang]}</p>
                        </div>
                        <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase mb-1">Narxi</span>
                                <span className="text-lg font-black text-blue-600 leading-none">{prod.price.toLocaleString('uz-UZ')} UZS</span>
                            </div>
                            <button onClick={() => alert('Savatga qo\'shildi')} className="p-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 active:scale-95 transition-all">
                                <ShoppingBag size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductGrid;
