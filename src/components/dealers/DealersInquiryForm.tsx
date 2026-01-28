import React from 'react';
import { ArrowRight } from 'lucide-react';

const DealersInquiryForm: React.FC = () => {
    return (
        <div className="bg-white border border-slate-100 rounded-[4rem] p-16 lg:p-24 shadow-2xl space-y-16">
            <div className="space-y-4">
                <h2 className="text-4xl lg:text-5xl font-black italic tracking-tight uppercase leading-none">Dilerlikka Ariza</h2>
                <p className="text-slate-400 italic font-medium">Barcha maydonlarni to'ldiring, menejerimiz 24 soat ichida siz bilan bog'lanadi.</p>
            </div>
            <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Kompaniya nomi</label>
                        <input required type="text" placeholder="MCHJ Mebel-Pro" className="w-full px-8 py-5 bg-slate-50 border-none rounded-2xl outline-none font-bold text-sm focus:ring-2 focus:ring-blue-100 transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Shahar / Hudud</label>
                        <input required type="text" placeholder="Farg'ona" className="w-full px-8 py-5 bg-slate-50 border-none rounded-2xl outline-none font-bold text-sm focus:ring-2 focus:ring-blue-100 transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">F.I.SH</label>
                        <input required type="text" placeholder="Hamkor ismi" className="w-full px-8 py-5 bg-slate-50 border-none rounded-2xl outline-none font-bold text-sm focus:ring-2 focus:ring-blue-100 transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Telefon</label>
                        <input required type="tel" defaultValue="+998" className="w-full px-8 py-5 bg-slate-50 border-none rounded-2xl outline-none font-bold text-sm focus:ring-2 focus:ring-blue-100 transition-all" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 ml-4">Qo'shimcha izoh</label>
                    <textarea placeholder="Showroom maydoni, tajriba va boshqalar..." className="w-full px-8 py-5 bg-slate-50 border-none rounded-2xl outline-none font-bold h-40 italic text-sm focus:ring-2 focus:ring-blue-100 transition-all"></textarea>
                </div>
                <button type="submit" className="w-full py-8 bg-blue-600 text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-2xl shadow-2xl shadow-blue-500/20 hover:bg-slate-900 transition-all flex items-center justify-center space-x-4 active:scale-95">
                    <span>Ariza yuborish</span>
                    <ArrowRight size={20} />
                </button>
            </form>
        </div>
    );
};

export default DealersInquiryForm;
