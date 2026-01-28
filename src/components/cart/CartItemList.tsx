import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { CartItem, Product } from '../../types/types';

interface CartItemListProps {
    cart: CartItem[];
    lang: string;
    addToCart: (p: Product, qty: number) => void;
    removeFromCart: (id: string) => void;
}

const CartItemList: React.FC<CartItemListProps> = (props) => {
    const { cart, lang, addToCart, removeFromCart } = props;
    const navigate = useNavigate();

    return (
        <div className="lg:col-span-8 space-y-8">
            {cart.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-center bg-white p-8 rounded-[3.5rem] border border-slate-50 hover:shadow-xl transition-all gap-10">
                    <div className="w-40 h-40 rounded-[2.5rem] overflow-hidden bg-slate-50 flex-shrink-0 border border-slate-50 shadow-sm">
                        <img src={item.images[0]} alt={item.name[lang as any]} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow space-y-2 text-center sm:text-left">
                        <p className="text-[9px] font-black uppercase tracking-widest text-slate-300">{item.category}</p>
                        <h3 className="text-3xl font-serif font-light leading-none">{item.name[lang as any]}</h3>
                        <div className="text-[#8B7E66] font-serif text-lg pt-2">{item.price.toLocaleString('uz-UZ')} UZS</div>
                    </div>
                    <div className="flex items-center space-x-8">
                        <div className="flex items-center border border-slate-100 rounded-full px-4 py-2 bg-[#FDFCF8]">
                            <button
                                onClick={() => { if (item.quantity > 1) addToCart(item as any, -1); }}
                                className="p-2 text-slate-300 hover:text-slate-900 transition-colors"
                            >
                                <Minus size={16} />
                            </button>
                            <span className="w-10 text-center font-serif italic text-lg">{item.quantity}</span>
                            <button
                                onClick={() => addToCart(item as any, 1)}
                                className="p-2 text-slate-300 hover:text-slate-900 transition-colors"
                            >
                                <Plus size={16} />
                            </button>
                        </div>
                        <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-4 text-slate-200 hover:text-red-400 transition-colors border border-slate-50 rounded-full hover:bg-slate-50"
                        >
                            <Trash2 size={20} strokeWidth={1.5} />
                        </button>
                    </div>
                </div>
            ))}

            <button onClick={() => navigate('/catalog')} className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 hover:text-[#1A1A1A] transition-colors pt-6 px-4">
                <ArrowLeft size={16} />
                <span>Continue Browsing</span>
            </button>
        </div>
    );
};

export default CartItemList;
