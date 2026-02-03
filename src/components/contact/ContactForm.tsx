import React from 'react';
import { Check, Send } from 'lucide-react';

interface ContactFormProps {
    sent: boolean;
    handleContactSubmit: (e: React.FormEvent) => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ sent, handleContactSubmit }) => {
    return (
        <form onSubmit={handleContactSubmit} className="bg-white p-8 lg:p-20 rounded-[2.5rem] lg:rounded-[4rem] border border-slate-100 shadow-2xl space-y-12 relative overflow-hidden">
            {sent && (
                <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center space-y-6 text-center p-10 animate-in zoom-in-95">
                    <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl shadow-green-500/20">
                        <Check size={40} strokeWidth={3} />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-4xl font-black italic uppercase tracking-tighter">Xabar yuborildi!</h3>
                        <p className="text-slate-400 italic font-medium">Mutaxassislarimiz tez orada siz bilan bog'lanishadi.</p>
                    </div>
                </div>
            )}
            <div className="space-y-2 text-center">
                <h3 className="text-4xl font-black italic tracking-tight uppercase">Xabar yuboring</h3>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">15 daqiqa ichida javob beramiz</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Ismingiz</label>
                    <input required type="text" placeholder="Ali Valiyev" className="w-full px-8 py-5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-100 font-bold text-sm" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Telefon</label>
                    <input required type="tel" defaultValue="+998" className="w-full px-8 py-5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-100 font-bold text-sm" />
                </div>
            </div>
            <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Xabar matni</label>
                <textarea required placeholder="Xabaringizni yozing..." className="w-full px-8 py-5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-100 font-bold text-sm h-48 italic"></textarea>
            </div>
            <button type="submit" className="w-full py-7 bg-slate-900 text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-2xl shadow-2xl hover:bg-blue-600 transition-all flex items-center justify-center space-x-3 group">
                <span>Yuborish</span>
                <Send size={18} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
            </button>
        </form>
    );
};

export default ContactForm;
