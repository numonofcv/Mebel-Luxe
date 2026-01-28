import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    ShoppingCart, Menu, X, Phone, Truck, Heart, UserCircle, LayoutGrid, Package, Palette
} from 'lucide-react';
import { Language } from '../../types/types';
import { CATEGORIES } from '../../constants/constants';
import { useTranslation } from '../../contexts/LanguageContext';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';

const Navbar: React.FC = () => {
    const { lang, setLang, t } = useTranslation();
    const { cartCount } = useCart();
    const { wishlist } = useWishlist();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [searchVal, setSearchVal] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchVal.trim()) {
            navigate(`/catalog?q=${encodeURIComponent(searchVal)}`);
            setSearchVal('');
            setIsOpen(false);
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            <div className="bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest py-2 px-6 flex justify-between items-center">
                <div className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1"><Phone size={12} /> <span>+998 71 123 45 67</span></span>
                    <span className="hidden md:flex items-center space-x-1"><Truck size={12} /> <span>Bepul Yetkazib Berish</span></span>
                </div>
                <div className="flex items-center space-x-4">
                    <Link to="/design-studio" className="text-blue-400 hover:text-white transition-colors uppercase flex items-center gap-1.5"><Palette size={12} /> {t('designStudio')}</Link>
                    <div className="h-3 w-px bg-slate-700"></div>
                    <div className="flex space-x-2">
                        {(['uz', 'ru', 'en'] as Language[]).map((l) => (
                            <button key={l} onClick={() => setLang(l)} className={`uppercase text-[9px] font-black ${lang === l ? 'text-blue-400' : 'text-slate-500 hover:text-white'}`}>
                                {l}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <nav className={`transition-all duration-300 ${scrolled ? 'glass-nav py-3 shadow-lg' : 'bg-white py-5 shadow-sm'}`}>
                <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between gap-8">
                    <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
                        <div className="bg-blue-600 p-1.5 rounded-lg">
                            <Package size={24} className="text-white" />
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="text-xl font-black tracking-tighter text-slate-900 uppercase">Mebel<span className="text-blue-600">Luxe</span></span>
                            <span className="text-[8px] font-bold tracking-[0.3em] uppercase text-slate-400">Marketplace</span>
                        </div>
                    </Link>

                    <form onSubmit={handleSearch} className="hidden md:flex flex-grow max-w-xl relative">
                        <input
                            type="text"
                            value={searchVal}
                            onChange={(e) => setSearchVal(e.target.value)}
                            placeholder={t('search')}
                            className="w-full bg-slate-50 border-none rounded-xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all outline-none"
                        />
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                            <LayoutGrid size={18} />
                        </div>
                    </form>

                    <div className="flex items-center space-x-2 lg:space-x-4">
                        <Link to="/wishlist" className="relative p-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors hidden sm:block">
                            <Heart size={20} />
                            {wishlist.length > 0 && (
                                <span className="absolute top-1.5 right-1.5 bg-red-500 text-white text-[8px] font-black w-3.5 h-3.5 flex items-center justify-center rounded-full">
                                    {wishlist.length}
                                </span>
                            )}
                        </Link>
                        <Link to="/cart" className="relative p-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                            <ShoppingCart size={20} />
                            {cartCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 bg-blue-600 text-white text-[8px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <div className="h-8 w-px bg-slate-100 mx-2 hidden lg:block"></div>
                        <Link to="/login" className="flex items-center space-x-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl transition-all hover:bg-blue-600 shadow-xl shadow-slate-900/10">
                            <UserCircle size={18} />
                            <span className="text-[10px] font-black uppercase tracking-widest hidden lg:block">Kirish</span>
                        </Link>
                        <button className="lg:hidden p-2 text-slate-900" onClick={() => setIsOpen(!isOpen)}>
                            <Menu size={24} />
                        </button>
                    </div>
                </div>

                <div className="hidden lg:block border-t border-slate-50 mt-3">
                    <div className="container mx-auto px-8 flex items-center space-x-8 py-2">
                        <Link to="/catalog" className="flex items-center space-x-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
                            <LayoutGrid size={16} />
                            <span>Hamma bo'limlar</span>
                        </Link>
                        {CATEGORIES.map(cat => (
                            <Link key={cat.id} to={`/catalog?category=${cat.slug}`} className="text-[10px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors">
                                {cat.name[lang]}
                            </Link>
                        ))}
                        <div className="flex-grow"></div>
                        <Link to="/design-studio" className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline flex items-center">
                            <Palette size={14} className="mr-2" />
                            <span>{t('designStudio')}</span>
                        </Link>
                    </div>
                </div>
            </nav>

            {isOpen && (
                <div className="lg:hidden fixed inset-0 bg-white z-[100] p-6 flex flex-col animate-in slide-in-from-right duration-300">
                    <div className="flex justify-between items-center mb-10">
                        <Link to="/" className="flex items-center space-x-2" onClick={() => setIsOpen(false)}>
                            <div className="bg-blue-600 p-1 rounded-lg"><Package size={20} className="text-white" /></div>
                            <span className="text-xl font-black tracking-tighter uppercase">MebelLuxe</span>
                        </Link>
                        <button onClick={() => setIsOpen(false)}><X size={28} /></button>
                    </div>
                    <div className="space-y-6 flex flex-col">
                        <Link to="/catalog" onClick={() => setIsOpen(false)} className="text-2xl font-black border-b pb-4 uppercase tracking-tighter">Katalog</Link>
                        <Link to="/design-studio" onClick={() => setIsOpen(false)} className="text-2xl font-black border-b pb-4 uppercase tracking-tighter text-blue-600">{t('designStudio')}</Link>
                        <Link to="/showroom" onClick={() => setIsOpen(false)} className="text-2xl font-black border-b pb-4 uppercase tracking-tighter">Showroomlar</Link>
                        <Link to="/blog" onClick={() => setIsOpen(false)} className="text-2xl font-black border-b pb-4 uppercase tracking-tighter">Blog</Link>
                        <Link to="/about" onClick={() => setIsOpen(false)} className="text-2xl font-black border-b pb-4 uppercase tracking-tighter">Kompaniya</Link>
                    </div>
                    <div className="mt-auto">
                        <Link to="/login" onClick={() => setIsOpen(false)} className="block w-full py-5 bg-blue-600 text-white text-center font-black uppercase tracking-widest rounded-2xl">Shaxsiy kabinet</Link>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
