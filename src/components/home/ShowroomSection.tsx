import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone } from 'lucide-react';

const ShowroomSection: React.FC = () => {
    return (
        <section className="container mx-auto px-4 lg:px-8">
            <div className="bg-slate-900 rounded-[2rem] lg:rounded-[4rem] p-8 lg:p-28 relative overflow-hidden text-white flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                <div className="relative z-10 lg:w-1/2 space-y-12">
                    <div className="space-y-6">
                        <div className="h-1.5 w-24 bg-blue-600 rounded-full"></div>
                        <h2 className="text-4xl lg:text-8xl font-black leading-none tracking-tighter italic">Showroomga <br /> marhamat</h2>
                    </div>
                    <p className="text-2xl text-slate-400 font-light leading-relaxed italic max-w-xl">
                        Marketplace mahsulotlarini o'z ko'zingiz bilan ko'ring. Toshkent markazidagi 2000 m² maydonga ega ko'rgazma zalimizda professional maslahat oling.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-8 pt-6">
                        <Link to="/showroom" className="px-14 py-7 bg-blue-600 text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-2xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/40 text-center">
                            Manzilni aniqlash
                        </Link>
                        <Link to="/contact" className="px-14 py-7 bg-white/5 backdrop-blur-md text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-2xl hover:bg-white/10 transition-all border border-white/10 text-center">
                            Uchrashuv belgilash
                        </Link>
                    </div>
                </div>
                <div className="relative z-10 lg:w-1/3 w-full">
                    <div className="bg-white/5 backdrop-blur-3xl p-12 rounded-[3.5rem] border border-white/10 space-y-10 shadow-2xl">
                        <div className="flex items-center space-x-6 group">
                            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"><MapPin size={28} /></div>
                            <div><h4 className="text-xl font-bold">Bosh Showroom</h4><p className="text-sm text-slate-400">Toshkent, Shayxontohur tumani</p></div>
                        </div>
                        <div className="flex items-center space-x-6 group">
                            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"><Clock size={28} /></div>
                            <div><h4 className="text-xl font-bold">Ish vaqti</h4><p className="text-sm text-slate-400">09:00 — 21:00, Dam olishsiz</p></div>
                        </div>
                        <div className="flex items-center space-x-6 group">
                            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"><Phone size={28} /></div>
                            <div><h4 className="text-xl font-bold">Aloqa markazi</h4><p className="text-sm text-slate-400">+998 71 123 45 67</p></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ShowroomSection;
