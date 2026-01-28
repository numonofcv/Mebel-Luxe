import React from 'react';
import { Globe } from 'lucide-react';

const DealersHero: React.FC = () => {
    return (
        <section className="container mx-auto px-4 lg:px-8 pt-16">
            <div className="max-w-4xl mx-auto text-center space-y-10">
                <div className="inline-flex items-center space-x-3 bg-blue-50 px-6 py-3 rounded-full text-blue-600">
                    <Globe size={16} />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">B2B Partnership</span>
                </div>
                <h1 className="text-6xl lg:text-8xl font-black italic tracking-tighter uppercase leading-[0.9]">Dilerlik <br /> <span className="text-blue-600">Imkoniyatlari</span></h1>
                <p className="text-2xl text-slate-400 font-light italic leading-relaxed max-w-2xl mx-auto">Sizning hududingizda bizning brendimizni taqdim eting. Muvaffaqiyatli biznesingizni biz bilan birga quring.</p>
            </div>
        </section>
    );
};

export default DealersHero;
