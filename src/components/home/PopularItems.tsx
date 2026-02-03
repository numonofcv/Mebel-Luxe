import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../../constants/constants';
import { useTranslation } from '../../contexts/LanguageContext';

const PopularItems: React.FC = () => {
    const { lang } = useTranslation();

    return (
        <section className="bg-white py-32">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="flex justify-between items-baseline mb-20">
                    <h2 className="text-3xl lg:text-5xl font-black tracking-tight uppercase italic">Hafta Xitlari</h2>
                    <Link to="/catalog" className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 hover:text-blue-600 transition-colors">Barchasi</Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {PRODUCTS.slice(0, 4).map((prod) => (
                        <div key={prod.id} className="marketplace-card group bg-white border border-slate-50 p-6 rounded-[3rem]">
                            <Link to={`/product/${prod.id}`} className="block relative aspect-square rounded-[2.5rem] overflow-hidden bg-slate-50 mb-8">
                                <img src={prod.images[0]} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" alt={prod.name[lang]} />
                                <div className="absolute top-6 left-6 flex flex-col gap-3">
                                    <span className="bg-slate-900/90 backdrop-blur-md text-white text-[8px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-xl">Marketplace</span>
                                </div>
                                <button className="absolute top-6 right-6 p-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                                    <Heart size={20} />
                                </button>
                            </Link>

                            <div className="space-y-6">
                                <div className="px-2">
                                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-300 mb-2">{prod.category}</p>
                                    <Link to={`/product/${prod.id}`} className="block text-2xl font-black text-slate-800 hover:text-blue-600 transition-colors truncate tracking-tighter">
                                        {prod.name[lang]}
                                    </Link>
                                </div>

                                <div className="flex justify-between items-center bg-slate-50 p-5 rounded-[2rem]">
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-black text-slate-400 uppercase leading-none mb-1">Marketplace Narxi</span>
                                        <span className="text-xl font-black text-blue-600 leading-none">{prod.price.toLocaleString('uz-UZ')} UZS</span>
                                    </div>
                                    <button onClick={() => alert('Savatga qo\'shildi')} className="p-4 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all">
                                        <ShoppingBag size={22} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularItems;
