import React from 'react';
import { Award, Truck, Zap } from 'lucide-react';

const DealersBenefits: React.FC = () => {
    return (
        <div className="bg-slate-900 rounded-[4rem] p-16 lg:p-24 text-white space-y-16 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-full h-1/2 bg-blue-600/5 blur-3xl"></div>
            <h2 className="text-4xl lg:text-5xl font-black italic tracking-tight uppercase leading-none relative z-10">Hamkorlik <br /> Afzalliklari</h2>
            <div className="grid grid-cols-1 gap-12 relative z-10">
                {[
                    { icon: Award, title: "Maxsus Narxlar", desc: "Bozordagi eng raqobatbardosh ulgurji narxlar va qulay to'lov shartlari." },
                    { icon: Truck, title: "Logistika", desc: "O'zbekistonning istalgan hududiga o'z vaqtida va xavfsiz yetkazib berish." },
                    { icon: Zap, title: "Marketing", desc: "Showroom dizayni, brending materiallari va reklama ko'magi." }
                ].map(item => (
                    <div key={item.title} className="flex items-start space-x-8">
                        <div className="w-16 h-16 bg-blue-600 rounded-[1.5rem] flex items-center justify-center flex-shrink-0 shadow-xl shadow-blue-500/10"><item.icon size={28} /></div>
                        <div className="space-y-2">
                            <h4 className="text-2xl font-black italic uppercase tracking-tighter">{item.title}</h4>
                            <p className="text-slate-400 italic font-medium leading-relaxed">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DealersBenefits;
