import React from 'react';
import { Truck, ShieldCheck, Award, TrendingUp } from 'lucide-react';

const TrustBadges: React.FC = () => {
    const badges = [
        { icon: Truck, title: 'Tezkor Yetkazish', desc: '48 soat ichida butun O\'zbekiston bo\'ylab' },
        { icon: ShieldCheck, title: 'Sifat Kafolati', desc: 'Faqat sertifikatlangan premium brendlar' },
        { icon: Award, title: 'Eng Yaxshi Narx', desc: 'Marketplace orqali bevosita narxlar' },
        { icon: TrendingUp, title: 'Keng Assortiment', desc: '5000 dan ortiq eksklyuziv modellar' },
    ];

    return (
        <section className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {badges.map((item, i) => (
                    <div key={i} className="bg-white p-6 lg:p-10 rounded-[2rem] lg:rounded-[2.5rem] border border-slate-100 flex flex-col space-y-6 hover:shadow-2xl hover:shadow-slate-100 transition-all group">
                        <div className="w-16 h-16 bg-slate-50 rounded-2xl text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                            <item.icon size={28} />
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-black text-slate-900 text-lg">{item.title}</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TrustBadges;
