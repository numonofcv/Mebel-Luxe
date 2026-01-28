import React from 'react';
import { Sparkles } from 'lucide-react';

const ProductDetailsTab: React.FC = () => {
    return (
        <div className="lg:col-span-7 space-y-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                <div className="space-y-8">
                    <h2 className="text-5xl font-serif font-light italic leading-tight">A Narrative in Wood <br /> & Fabric.</h2>
                    <p className="text-slate-500 font-light leading-relaxed">Every piece in our archive is a testament to the dialogue between designer and artisan. We believe furniture shouldn't just occupy space; it should breathe life into the architecture of your home.</p>
                    <ul className="space-y-4 text-sm font-light text-slate-600">
                        <li className="flex items-center space-x-3"><span className="w-2 h-2 rounded-full bg-[#8B7E66]"></span> <span>Ethically Sourced Natural Hardwoods</span></li>
                        <li className="flex items-center space-x-3"><span className="w-2 h-2 rounded-full bg-[#8B7E66]"></span> <span>Bespoke Hand-Finished Details</span></li>
                    </ul>
                </div>
                <div className="aspect-square rounded-[5rem] overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Artisan details" />
                </div>
            </div>
            <div className="bg-white p-16 rounded-[4rem] border border-slate-50 space-y-12">
                <div className="flex items-center space-x-4">
                    <Sparkles size={32} className="text-[#8B7E66]" />
                    <h3 className="text-3xl font-serif font-light italic">Artisanal Details</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
                    <div className="space-y-4">
                        <p className="text-[9px] font-black uppercase tracking-widest text-slate-300">Konstruktsiya</p>
                        <p className="text-sm font-medium leading-relaxed">Premium darajadagi xomashyolardan foydalanilgan.</p>
                    </div>
                    <div className="space-y-4">
                        <p className="text-[9px] font-black uppercase tracking-widest text-slate-300">Yuzasi</p>
                        <p className="text-sm font-medium leading-relaxed">Ekologik toza lak va bo'yoqlar bilan ishlov berilgan.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsTab;
