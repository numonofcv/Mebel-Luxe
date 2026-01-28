import React from 'react';
import { Scale, X } from 'lucide-react';
import { Product } from '../../types/types';

interface CompareToolbarProps {
    compareIds: string[];
    comparedProducts: Product[];
    toggleCompare: (id: string) => void;
    setShowCompareModal: (val: boolean) => void;
}

const CompareToolbar: React.FC<CompareToolbarProps> = (props) => {
    const { compareIds, comparedProducts, toggleCompare, setShowCompareModal } = props;

    return (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[60] w-full max-w-2xl px-4 animate-in slide-in-from-bottom-10">
            <div className="bg-slate-900 text-white p-4 rounded-[2rem] shadow-2xl flex items-center justify-between border border-white/10 backdrop-blur-md">
                <div className="flex items-center space-x-4 pl-4">
                    <div className="bg-blue-600 p-2 rounded-xl"><Scale size={20} /></div>
                    <div className="hidden sm:block"><p className="text-xs font-bold text-slate-400">{compareIds.length} ta mahsulot</p></div>
                </div>
                <div className="flex items-center space-x-3 overflow-x-auto scroll-hide px-4">
                    {comparedProducts.map(p => (
                        <div key={p.id} className="relative w-10 h-10 rounded-xl overflow-hidden bg-slate-800 border border-white/5 flex-shrink-0 group">
                            <img src={p.images[0]} alt="" className="w-full h-full object-cover opacity-60" />
                            <button
                                onClick={() => toggleCompare(p.id)}
                                className="absolute inset-0 flex items-center justify-center bg-red-500/80 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X size={12} />
                            </button>
                        </div>
                    ))}
                </div>
                <button
                    onClick={() => setShowCompareModal(true)}
                    disabled={compareIds.length < 2}
                    className="px-6 py-3 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-blue-700 disabled:opacity-30 transition-all"
                >
                    Solishtirish
                </button>
            </div>
        </div>
    );
};

export default CompareToolbar;
