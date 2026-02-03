import React from 'react';
import { Sparkles } from 'lucide-react';

const AboutHero: React.FC = () => {
    return (
        <section className="container mx-auto px-4 lg:px-8 pt-16">
            <div className="max-w-4xl mx-auto text-center space-y-10">
                <div className="inline-flex items-center space-x-3 bg-blue-50 px-6 py-3 rounded-full text-blue-600">
                    <Sparkles size={16} />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Bizning hikoyamiz</span>
                </div>
                <h1 className="text-4xl lg:text-8xl font-black italic tracking-tighter text-slate-900 leading-[0.9]">
                    MebelLuxe: Sifat va <span className="text-blue-600">Innovatsiya</span> maskani
                </h1>
                <p className="text-2xl text-slate-400 font-light leading-relaxed italic max-w-2xl mx-auto">
                    "Bizning maqsadimiz — har bir xonadonga shinamlik, uslub va zamonaviy texnologiyalarni olib kirish orqali hayot sifatini oshirishdir."
                </p>
            </div>
        </section>
    );
};

export default AboutHero;
