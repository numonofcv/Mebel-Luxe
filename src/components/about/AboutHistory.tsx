import React from 'react';
import { Award, Heart } from 'lucide-react';

const AboutHistory: React.FC = () => {
    return (
        <section className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                <div className="relative group">
                    <div className="absolute -inset-4 bg-blue-600/5 rounded-[4rem] group-hover:inset-0 transition-all duration-700"></div>
                    <img src="https://images.unsplash.com/photo-1574015974293-817f0efebb1b?auto=format&fit=crop&q=80&w=1200" alt="Workshop" className="relative rounded-[3.5rem] shadow-2xl" />
                </div>
                <div className="space-y-12">
                    <div className="space-y-6">
                        <h2 className="text-5xl font-black italic tracking-tight uppercase">14 Yillik Mukammallik</h2>
                        <p className="text-lg text-slate-500 leading-relaxed font-light italic">
                            2010-yilda tashkil topgan MebelLuxe kompaniyasi bugungi kunda O'zbekiston mebel bozorida yetakchi o'rinlardan birini egallaydi. Biz faqat ekologik toza xomashyolardan foydalanamiz.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-10">
                        <div className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm space-y-4 hover:shadow-xl transition-all">
                            <Award size={32} className="text-blue-600" />
                            <div>
                                <div className="text-4xl font-black text-slate-900 tracking-tighter">14+</div>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Yillik Tajriba</div>
                            </div>
                        </div>
                        <div className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm space-y-4 hover:shadow-xl transition-all">
                            <Heart size={32} className="text-red-500" />
                            <div>
                                <div className="text-4xl font-black text-slate-900 tracking-tighter">50k+</div>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mamnun Mijozlar</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutHistory;
