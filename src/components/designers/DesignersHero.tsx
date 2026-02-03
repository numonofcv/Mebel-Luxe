import React from 'react';
import { Sparkles } from 'lucide-react';

const DesignersHero: React.FC = () => {
    return (
        <section className="container mx-auto px-4 lg:px-8 pt-16">
            <div className="bg-slate-900 rounded-[2rem] lg:rounded-[4rem] p-8 lg:p-28 text-white flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-blue-600/20 to-transparent"></div>
                <div className="lg:w-1/2 relative z-10 space-y-12">
                    <div className="space-y-8">
                        <div className="inline-flex items-center space-x-3 bg-blue-600 px-6 py-3 rounded-full text-white shadow-xl shadow-blue-500/20">
                            <Sparkles size={16} />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">PRO Partnership</span>
                        </div>
                        <h1 className="text-4xl lg:text-8xl font-black italic tracking-tighter leading-[0.9] uppercase">Dizaynerlar <br /> <span className="text-blue-500">Klubi</span></h1>
                        <p className="text-2xl text-slate-400 font-light italic leading-relaxed max-w-xl">Interyer dizaynerlari va arxitektorlar uchun maxsus portal. Loyihalaringizni professional darajaga ko'taring.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-6">
                        <button className="px-8 lg:px-14 py-5 lg:py-7 bg-white text-slate-900 text-[11px] font-black uppercase tracking-[0.4em] rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-2xl">A'zo bo'lish</button>
                        <button className="px-8 lg:px-10 py-5 lg:py-7 bg-white/10 backdrop-blur-md text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-2xl border border-white/10 hover:bg-white/20">Loyihalar</button>
                    </div>
                </div>
                <div className="lg:w-2/5 relative z-10">
                    <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
                        <img src="https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Interior Design" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DesignersHero;
