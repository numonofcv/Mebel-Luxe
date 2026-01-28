import React from 'react';
import { Link } from 'react-router-dom';
import {
    Package, Instagram, Facebook, Send, Phone
} from 'lucide-react';
import { CATEGORIES } from '../../constants/constants';
import { useTranslation } from '../../contexts/LanguageContext';

const Footer: React.FC = () => {
    const { lang, t } = useTranslation();
    return (
        <footer className="bg-slate-900 text-white pt-32 pb-16">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    <div className="space-y-8">
                        <div className="flex items-center space-x-2">
                            <div className="bg-blue-600 p-1.5 rounded-lg"><Package size={24} className="text-white" /></div>
                            <span className="text-2xl font-black tracking-tighter uppercase">Mebel<span className="text-blue-600">Luxe</span></span>
                        </div>
                        <p className="text-slate-400 text-sm font-light leading-relaxed italic max-w-xs">O'zbekistondagi eng yirik mebel marketplace platformasi. Sifat va dizayn uyg'unligi.</p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-blue-600 transition-all border border-white/5"><Instagram size={18} /></a>
                            <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-blue-600 transition-all border border-white/5"><Facebook size={18} /></a>
                            <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-blue-600 transition-all border border-white/5"><Send size={18} /></a>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Katalog</h4>
                        <ul className="space-y-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                            {CATEGORIES.map(cat => (
                                <li key={cat.id}><Link to={`/catalog?category=${cat.slug}`} className="hover:text-white transition-colors">{cat.name[lang]}</Link></li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Hamkorlik</h4>
                        <ul className="space-y-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                            <li><Link to="/about" className="hover:text-white transition-colors">Biz haqimizda</Link></li>
                            <li><Link to="/designers" className="hover:text-white transition-colors">Dizaynerlarga</Link></li>
                            <li><Link to="/dealers" className="hover:text-white transition-colors">Diler bo'lish</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Aloqa</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Bog'lanish</h4>
                        <div className="space-y-4">
                            <a href="tel:+998711234567" className="flex items-center space-x-3 text-white group">
                                <div className="p-2 bg-blue-600/20 text-blue-500 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-all"><Phone size={16} /></div>
                                <span className="font-black">+998 71 123 45 67</span>
                            </a>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Toshkent sh., Shayxontohur tumani</p>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-black uppercase tracking-[0.3em] text-slate-500">
                    <p>© 2024 MEBELLUXE MARKETPLACE. HAMMA HUQUQLAR HIMOYALANGAN.</p>
                    <div className="flex space-x-8 items-center opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
                        <img src="https://click.uz/click/images/click-logo.png" className="h-3" alt="Click" />
                        <img src="https://payme.uz/payme_logo.png" className="h-3" alt="Payme" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
