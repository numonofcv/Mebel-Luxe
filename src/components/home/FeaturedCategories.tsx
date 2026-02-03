import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../../constants/constants';
import { useTranslation } from '../../contexts/LanguageContext';

const FeaturedCategories: React.FC = () => {
    const { lang } = useTranslation();

    return (
        <section className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
                <div className="space-y-4">
                    <div className="h-1.5 w-16 bg-blue-600 rounded-full"></div>
                    <h2 className="text-3xl lg:text-5xl font-black tracking-tight text-slate-900 uppercase">Kategoriyalar</h2>
                </div>
                <Link to="/catalog" className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 hover:text-blue-600 flex items-center group transition-colors">
                    <span>Barcha bo'limlar</span>
                    <ChevronRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {CATEGORIES.map((cat) => (
                    <Link key={cat.id} to={`/catalog?category=${cat.slug}`} className="group relative aspect-[3/4] rounded-[3.5rem] overflow-hidden bg-slate-100">
                        <img src={cat.image} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" alt={cat.name[lang]} />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/10 to-transparent"></div>
                        <div className="absolute inset-0 p-10 flex flex-col justify-end">
                            <h3 className="text-white text-3xl font-black mb-2 tracking-tighter">{cat.name[lang]}</h3>
                            <span className="text-[9px] text-blue-400 font-black uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">Sotib olish</span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default FeaturedCategories;
