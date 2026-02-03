import React from 'react';
import { Wand2 } from 'lucide-react';

const DesignStudioHero: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="inline-flex items-center space-x-3 bg-blue-50 px-6 py-3 rounded-full text-blue-600">
                <Wand2 size={16} />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">3D Visualizer</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black italic tracking-tighter leading-[0.9] uppercase">Orzularingizni <br /> <span className="text-blue-600">Tasvirlang</span></h1>
            <p className="text-xl text-slate-400 font-light italic leading-relaxed">Matn kiriting va bizning tizimimiz sizga mukammal interyer dizaynini yaratib beradi.</p>
        </div>
    );
};

export default DesignStudioHero;
