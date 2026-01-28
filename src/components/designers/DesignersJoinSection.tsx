import React from 'react';
import { Check } from 'lucide-react';

const DesignersJoinSection: React.FC = () => {
    return (
        <section className="container mx-auto px-4 lg:px-8">
            <div className="bg-blue-50 rounded-[4.5rem] p-16 lg:p-28 flex flex-col lg:flex-row items-center gap-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-white/20 skew-x-12 translate-x-1/2"></div>
                <div className="lg:w-1/2 space-y-12 relative z-10">
                    <h2 className="text-6xl font-black tracking-tighter italic uppercase leading-none">Bugun qo'shiling, <br /> imtiyozlarni oling</h2>
                    <div className="grid grid-cols-1 gap-8">
                        {[
                            { title: "Exclusive Narxlar", desc: "Dizaynerlar uchun maxsus 'Trade' dasturi va chegirmalar." },
                            { title: "Shaxsiy Menejer", desc: "Loyihalaringizni yakunigacha nazorat qiluvchi mutaxassis." },
                            { title: "Prioritet Xizmat", desc: "Mebellarni tayyorlayish va yetkazib berishda eng birinchi navbat." }
                        ].map(item => (
                            <div key={item.title} className="flex items-start space-x-6">
                                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-blue-500/20"><Check size={20} strokeWidth={3} /></div>
                                <div className="space-y-1">
                                    <h4 className="text-xl font-black italic uppercase tracking-tighter text-slate-900">{item.title}</h4>
                                    <p className="text-slate-500 italic font-medium text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="lg:w-1/2 w-full bg-white p-12 lg:p-16 rounded-[4rem] shadow-2xl space-y-10 relative z-10 border border-white">
                    <div className="space-y-2 text-center">
                        <h3 className="text-3xl font-black italic uppercase tracking-tighter">Ariza Topshirish</h3>
                        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">24 soat ichida bog'lanamiz</p>
                    </div>
                    <div className="space-y-6">
                        <div className="space-y-4">
                            <input type="text" placeholder="To'liq Ismingiz" className="w-full px-8 py-5 bg-slate-50 rounded-2xl outline-none font-bold text-sm focus:ring-2 focus:ring-blue-100 transition-all" />
                            <input type="text" placeholder="Portfolio (Link)" className="w-full px-8 py-5 bg-slate-50 rounded-2xl outline-none font-bold text-sm focus:ring-2 focus:ring-blue-100 transition-all" />
                            <input type="tel" defaultValue="+998" className="w-full px-8 py-5 bg-slate-50 rounded-2xl outline-none font-bold text-sm focus:ring-2 focus:ring-blue-100 transition-all" />
                        </div>
                        <button className="w-full py-7 bg-blue-600 text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-2xl hover:bg-slate-900 transition-all shadow-2xl shadow-blue-500/20 active:scale-95">Tasdiqlash uchun yuborish</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DesignersJoinSection;
