import React from 'react';
import { ArrowRight, ArrowLeft, Lock } from 'lucide-react';
import { CartItem } from '../../types/types';

interface OrderSummarySidebarProps {
    cart: CartItem[];
    cartCount: number;
    totalAmount: number;
    lang: string;
    step: number;
    setStep: (s: number) => void;
}

const OrderSummarySidebar: React.FC<OrderSummarySidebarProps> = (props) => {
    const { cart, cartCount, totalAmount, lang, step, setStep } = props;

    return (
        <aside className="lg:col-span-5 space-y-10">
            <div className="bg-[#1A1A1A] text-white p-12 lg:p-16 rounded-[4rem] shadow-2xl space-y-12">
                <div className="flex justify-between items-baseline">
                    <h3 className="text-4xl font-serif font-light italic tracking-tight">Xulosa</h3>
                    <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.3em]">{cartCount} Model</span>
                </div>

                <div className="space-y-6 max-h-72 overflow-y-auto pr-4 scroll-hide border-b border-white/10 pb-10">
                    {cart.map(item => (
                        <div key={item.id} className="flex justify-between items-center group">
                            <div className="flex items-center space-x-6">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white/5 border border-white/10 p-1">
                                    <img src={item.images[0]} className="w-full h-full object-cover rounded-xl" alt={item.name[lang as any]} />
                                </div>
                                <div className="space-y-1">
                                    <span className="block text-sm font-bold text-white group-hover:text-blue-400 transition-colors truncate w-32">{item.name[lang as any]}</span>
                                    <span className="block text-[9px] text-white/30 font-black uppercase tracking-widest">Qty: {item.quantity}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="block text-sm font-black text-white">{(item.price * item.quantity).toLocaleString('uz-UZ')}</span>
                                <span className="block text-[8px] text-white/20 uppercase font-black">UZS</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="space-y-6 text-sm font-light text-white/60 italic">
                    <div className="flex justify-between">
                        <span>Oraliq jami</span>
                        <span className="text-white font-bold">{totalAmount.toLocaleString('uz-UZ')} UZS</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Xizmat ko'rsatish</span>
                        <span className="text-blue-400 font-bold">Tekin</span>
                    </div>
                    <div className="flex justify-between text-2xl font-serif text-white pt-6 border-t border-white/10 italic">
                        <span className="font-light">To'lov miqdori</span>
                        <span className="font-bold text-blue-500">{totalAmount.toLocaleString('uz-UZ')}</span>
                    </div>
                </div>

                <div className="pt-6 space-y-4">
                    <button
                        type="submit"
                        className="w-full py-7 bg-white text-slate-900 text-[11px] font-black uppercase tracking-[0.4em] rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-xl group flex items-center justify-center space-x-4"
                    >
                        <span>{step === 1 ? 'Keyingi qadam' : 'Buyurtmani tasdiqlash'}</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>

                    {step === 2 && (
                        <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="w-full py-4 text-[9px] font-black uppercase tracking-widest text-white/30 hover:text-white transition-colors flex items-center justify-center space-x-3"
                        >
                            <ArrowLeft size={14} />
                            <span>Ma'lumotlarni tahrirlash</span>
                        </button>
                    )}
                </div>

                <div className="flex items-center justify-center space-x-4 opacity-20 grayscale scale-75 pt-6">
                    <img src="https://click.uz/click/images/click-logo.png" className="h-4" alt="Click" />
                    <img src="https://payme.uz/payme_logo.png" className="h-4" alt="Payme" />
                </div>
            </div>

            <div className="p-10 border border-slate-100 rounded-[3rem] bg-white flex items-center space-x-6 group hover:border-blue-100 transition-colors">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                    <Lock size={28} />
                </div>
                <div>
                    <h4 className="font-black text-slate-900 italic">Xavfsiz Xarid</h4>
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">PCI-DSS Sertifikatlangan</p>
                </div>
            </div>
        </aside>
    );
};

export default OrderSummarySidebar;
