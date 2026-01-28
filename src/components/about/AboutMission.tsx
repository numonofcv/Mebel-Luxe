import React from 'react';
import { Target, Globe, Shield } from 'lucide-react';

const AboutMission: React.FC = () => {
    return (
        <section className="bg-slate-900 py-32 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 skew-x-12 translate-x-1/2"></div>
            <div className="container mx-auto px-4 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    <div className="space-y-8 p-12 bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10 hover:bg-white/10 transition-all">
                        <Target size={48} className="text-blue-500" />
                        <h3 className="text-3xl font-black italic uppercase">Missiyamiz</h3>
                        <p className="text-slate-400 font-light leading-relaxed italic">Har bir mijoz uchun individual yondashuv va jahon standartlariga mos sifatli mebel yetkazib berish.</p>
                    </div>
                    <div className="space-y-8 p-12 bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10 hover:bg-white/10 transition-all">
                        <Globe size={48} className="text-blue-500" />
                        <h3 className="text-3xl font-black italic uppercase">Qadriyatlar</h3>
                        <p className="text-slate-400 font-light leading-relaxed italic">Halollik, mas'uliyat va doimiy rivojlanish. Biz faqat ekologik toza xomashyolardan foydalanamiz.</p>
                    </div>
                    <div className="space-y-8 p-12 bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10 hover:bg-white/10 transition-all">
                        <Shield size={48} className="text-blue-500" />
                        <h3 className="text-3xl font-black italic uppercase">Kafolat</h3>
                        <p className="text-slate-400 font-light leading-relaxed italic">Premium sifat va uzoq yillik foydalanish uchun rasmiy zavod kafolati va servis xizmati.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMission;
