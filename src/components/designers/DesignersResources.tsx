import React from 'react';
import { Layers, Layout, FileText, FileDown } from 'lucide-react';

interface Asset {
    name: string;
    format: string;
    size: string;
    type: string;
}

interface DesignersResourcesProps {
    assets: Asset[];
}

const DesignersResources: React.FC<DesignersResourcesProps> = ({ assets }) => {
    return (
        <section className="container mx-auto px-4 lg:px-8">
            <div className="bg-white p-12 lg:p-24 rounded-[4rem] border border-slate-100 shadow-sm space-y-20">
                <div className="flex flex-col md:flex-row justify-between items-baseline gap-8 border-b border-slate-100 pb-12">
                    <div className="space-y-4">
                        <h2 className="text-5xl font-black italic tracking-tighter uppercase">Dizayner Resurslari</h2>
                        <p className="text-slate-400 font-medium italic">Sizning loyihalaringiz uchun yuqori sifatli 3D modellar va teksturalar</p>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-2xl flex items-center space-x-2">
                        {['All', '3D Models', 'Textures', 'PDF'].map(f => (
                            <button key={f} className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${f === 'All' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}>{f}</button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {assets.map((asset, i) => (
                        <div key={i} className="p-10 bg-slate-50 rounded-[3.5rem] border border-slate-100 flex flex-col justify-between group hover:bg-slate-900 transition-all duration-500">
                            <div className="space-y-8">
                                <div className="w-16 h-16 bg-blue-600 rounded-[1.5rem] flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-xl shadow-blue-500/10">
                                    {asset.type === 'model' ? <Layers size={28} /> : asset.type === 'texture' ? <Layout size={28} /> : <FileText size={28} />}
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-xl font-black group-hover:text-white transition-colors italic tracking-tighter uppercase">{asset.name}</h4>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{asset.format} • {asset.size}</p>
                                </div>
                            </div>
                            <button className="mt-12 flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 group-hover:text-white transition-all transform group-hover:translate-x-2">
                                <FileDown size={20} />
                                <span>Yuklab olish</span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DesignersResources;
