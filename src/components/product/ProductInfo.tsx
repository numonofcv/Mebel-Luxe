import React from 'react';
import { Star, Minus, Plus, Heart, Truck, ShieldCheck } from 'lucide-react';
import { Product } from '../../types/types';

interface ProductInfoProps {
    product: Product;
    lang: string;
    t: (key: string) => string;
    quantity: number;
    setQuantity: (val: number | ((prev: number) => number)) => void;
    addToCart: (p: Product, qty: number) => void;
    toggleWishlist: (p: Product) => void;
    isInWishlist: (id: string) => boolean;
}

const ProductInfo: React.FC<ProductInfoProps> = (props) => {
    const { product, lang, t, quantity, setQuantity, addToCart, toggleWishlist, isInWishlist } = props;

    return (
        <div className="lg:sticky lg:top-40 space-y-16">
            <div className="space-y-10">
                <div className="space-y-4">
                    <div className="flex items-center space-x-4 text-[10px] font-black uppercase tracking-[0.4em] text-[#8B7E66]">
                        <span>{product.category}</span>
                        <span className="w-8 h-[1px] bg-[#8B7E66]/20"></span>
                        <span>{product.style} Archive</span>
                    </div>
                    <h1 className="text-6xl lg:text-7xl font-serif font-light leading-tight italic tracking-tight">{product.name[lang as any]}</h1>
                </div>
                <div className="flex flex-col space-y-2">
                    <p className="text-4xl font-serif text-slate-900">{product.price.toLocaleString('uz-UZ')} UZS</p>
                    <div className="flex items-center space-x-3 text-[10px] font-black tracking-widest text-slate-300">
                        <div className="flex text-yellow-500">
                            {[...Array(5)].map((_, i) => <Star key={i} size={12} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />)}
                        </div>
                        <span>Based on {product.reviewsCount} critiques</span>
                    </div>
                </div>
                <p className="text-slate-500 text-lg font-light leading-relaxed max-w-lg italic">"{product.description[lang as any]}"</p>
            </div>

            <div className="grid grid-cols-2 gap-16 border-y border-slate-100 py-12">
                <div className="space-y-3">
                    <h5 className="text-[9px] font-black uppercase tracking-[0.3em] text-[#8B7E66]">Heritage Material</h5>
                    <p className="text-xl font-serif font-semibold">{product.material[lang as any]}</p>
                </div>
                <div className="space-y-3">
                    <h5 className="text-[9px] font-black uppercase tracking-[0.3em] text-[#8B7E66]">Specifications</h5>
                    <p className="text-xl font-serif font-semibold">{product.dimensions}</p>
                </div>
            </div>

            <div className="space-y-10">
                <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex items-center h-16 px-6 bg-white rounded-full border border-slate-100">
                        <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-2 text-slate-300 hover:text-slate-900"><Minus size={18} /></button>
                        <span className="w-12 text-center font-bold text-lg font-serif italic">{quantity}</span>
                        <button onClick={() => setQuantity(q => q + 1)} className="p-2 text-slate-300 hover:text-slate-900"><Plus size={18} /></button>
                    </div>
                    <button onClick={() => { addToCart(product, quantity); alert('Selection Added to Cart.'); }} className="flex-grow h-16 bg-[#1A1A1A] text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full hover:bg-[#8B7E66] transition-all shadow-2xl">{t('addToCart')}</button>
                    <button
                        onClick={() => toggleWishlist(product)}
                        className={`h-16 w-16 flex items-center justify-center rounded-full border border-slate-100 transition-all ${isInWishlist(product.id) ? 'bg-red-50 text-red-500 border-red-100' : 'text-slate-200 hover:text-red-400 hover:bg-white'}`}
                    >
                        <Heart size={22} strokeWidth={1.5} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
                    </button>
                </div>
                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 px-4">
                    <div className="flex items-center space-x-2"><Truck size={14} /> <span>2-3 Days Shipping</span></div>
                    <div className="flex items-center space-x-2"><ShieldCheck size={14} /> <span>2 Year Warranty</span></div>
                </div>
            </div>
        </div>
    );
};

export default ProductInfo;
