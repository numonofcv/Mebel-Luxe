import React from 'react';
import { X } from 'lucide-react';
import { Product } from '../../types/types';
import { Language } from '../../types/types';

interface CompareModalProps {
    setShowCompareModal: (val: boolean) => void;
    comparedProducts: Product[];
    lang: Language;
}

const CompareModal: React.FC<CompareModalProps> = ({ setShowCompareModal, comparedProducts, lang }) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-lg" onClick={() => setShowCompareModal(false)}></div>
            <div className="relative bg-white w-full max-w-7xl h-full max-h-[90vh] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95">
                <div className="p-8 border-b flex justify-between items-center bg-slate-50">
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Solishtirish</h2>
                    <button onClick={() => setShowCompareModal(false)} className="p-4 bg-white rounded-2xl hover:bg-slate-100 shadow-sm transition-all"><X size={24} /></button>
                </div>
                <div className="flex-grow overflow-auto p-8 lg:p-12 scroll-hide">
                    <div className="min-w-[1000px]">
                        <div className="grid grid-cols-5 gap-8">
                            <div className="space-y-20 pt-[240px]">
                                <div className="h-10 text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center border-b border-slate-100">Narxi</div>
                                <div className="h-10 text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center border-b border-slate-100">Material</div>
                                <div className="h-10 text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center border-b border-slate-100">O'lchamlar</div>
                            </div>
                            {comparedProducts.map(p => (
                                <div key={p.id} className="space-y-20">
                                    <div className="space-y-4">
                                        <div className="aspect-square rounded-[2.5rem] overflow-hidden bg-slate-100 shadow-sm border border-slate-100"><img src={p.images[0]} className="w-full h-full object-cover" /></div>
                                        <h4 className="text-xl font-black text-slate-900 truncate">{p.name[lang]}</h4>
                                    </div>
                                    <div className="h-10 text-lg font-black text-blue-600 flex items-center border-b border-slate-50">{p.price.toLocaleString('uz-UZ')} UZS</div>
                                    <div className="h-10 text-sm font-bold text-slate-700 flex items-center border-b border-slate-50">{p.material[lang]}</div>
                                    <div className="h-10 text-sm font-bold text-slate-700 flex items-center border-b border-slate-50">{p.dimensions}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompareModal;
