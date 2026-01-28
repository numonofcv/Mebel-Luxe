import React from 'react';
import { Truck, User, Smartphone, MapPin, ShieldCheck } from 'lucide-react';

const ShippingForm: React.FC = () => {
    return (
        <div className="bg-white p-12 lg:p-16 rounded-[4rem] border border-slate-50 shadow-2xl space-y-12 animate-in slide-in-from-left-8 duration-500">
            <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-[1.5rem] flex items-center justify-center shadow-sm">
                    <Truck size={28} />
                </div>
                <h3 className="text-4xl font-serif font-light italic tracking-tight">Yetkazib berish</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                    <label className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 ml-4">To'liq ism-sharifingiz</label>
                    <div className="relative group">
                        <User size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                        <input required type="text" className="w-full bg-slate-50 border-none rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none transition-all" placeholder="Masalan: Ali Valiyev" />
                    </div>
                </div>
                <div className="space-y-3">
                    <label className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 ml-4">Telefon raqamingiz</label>
                    <div className="relative group">
                        <Smartphone size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                        <input required type="tel" defaultValue="+998" className="w-full bg-slate-50 border-none rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none transition-all" />
                    </div>
                </div>
                <div className="md:col-span-2 space-y-3">
                    <label className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 ml-4">To'liq manzilingiz</label>
                    <div className="relative group">
                        <MapPin size={18} className="absolute left-6 top-6 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                        <textarea required className="w-full bg-slate-50 border-none rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none transition-all h-32 italic" placeholder="Toshkent shahri, Shayxontohur tumani, 12-uy..."></textarea>
                    </div>
                </div>
            </div>

            <div className="p-8 bg-blue-50/50 rounded-3xl border border-blue-100 flex items-start space-x-4">
                <ShieldCheck size={20} className="text-blue-600 flex-shrink-0" />
                <p className="text-xs text-blue-600 font-medium leading-relaxed italic">
                    Faqat O'zbekiston hududi bo'ylab yetkazib beramiz. Toshkent ichida 24 soatda, viloyatlarga 3 ish kunida yetkaziladi.
                </p>
            </div>
        </div>
    );
};

export default ShippingForm;
