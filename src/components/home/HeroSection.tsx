import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ChevronRight, Zap } from 'lucide-react';

const HeroSection: React.FC = () => {
    return (
        <section className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[912px] lg:h-[650px]">
                { }
                <div className="lg:col-span-8 relative group rounded-[3.5rem] overflow-hidden bg-slate-900 shadow-2xl">
                    <img
                        src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1600"
                        className="w-full h-full object-cover opacity-60 transition-transform duration-[3s] group-hover:scale-110"
                        alt="Premium Interior"
                    />
                    <div className="absolute inset-0 py-20 px-8 lg:p-20 flex flex-col justify-center text-white space-y-4 lg:space-y-10">
                        <div className="inline-flex items-center space-x-3 bg-blue-600/20 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full w-fit">
                            <Sparkles size={16} className="text-blue-400" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Premium Collection 2024</span>
                        </div>
                        <h1 className="text-3xl sm:text-4xl lg:text-8xl font-black tracking-tighter leading-[1.1] lg:leading-[0.9] max-w-3xl italic">
                            Sizning orzuingizdagi <br /> <span className="text-blue-500 underline decoration-white/20 underline-offset-8">Interyer</span>
                        </h1>
                        <p className="text-base sm:text-xl text-slate-300 font-medium max-w-lg leading-relaxed italic">
                            O'zbekistonning eng yirik mebel marketplace platformasi. Sifat, uslub va ishonch uyg'unligi.
                        </p>
                        <div className="flex flex-row gap-2 sm:gap-6 pt-2 lg:pt-6">
                            <Link to="/catalog" className="flex-1 px-3 lg:px-12 py-4 lg:py-6 bg-blue-600 text-white font-black uppercase tracking-tight sm:tracking-[0.2em] text-[10px] lg:text-[11px] rounded-2xl shadow-2xl shadow-blue-500/20 hover:bg-blue-700 transition-all flex items-center justify-center group">
                                <span className="truncate">Katalog</span>
                                <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform sm:size-[18px]" />
                            </Link>
                            <Link to="/about" className="flex-1 px-3 lg:px-12 py-4 lg:py-6 bg-white/10 backdrop-blur-md text-white font-black uppercase tracking-tight sm:tracking-[0.2em] text-[10px] lg:text-[11px] rounded-2xl border border-white/10 hover:bg-white/20 transition-all text-center truncate">
                                Biz haqimizda
                            </Link>
                        </div>
                    </div>
                </div>

                { }
                <div className="lg:col-span-4 grid grid-rows-2 gap-8">
                    <div className="bg-slate-100 rounded-[3rem] p-10 relative overflow-hidden group border border-slate-200">
                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div className="space-y-4">
                                <span className="text-blue-600 font-black uppercase text-[10px] tracking-[0.3em]">Marketplace Exclusive</span>
                                <h3 className="text-4xl font-black text-slate-900 leading-tight">Dizaynerlar <br /> tanlovi</h3>
                            </div>
                            <Link to="/catalog?style=modern" className="flex items-center space-x-2 text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-blue-600 transition-colors">
                                <span>Ko'rib chiqish</span>
                                <ChevronRight size={14} />
                            </Link>
                        </div>
                        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-blue-600/5 rounded-full blur-3xl group-hover:scale-150 transition-transform"></div>
                    </div>
                    <div className="bg-blue-600 rounded-[3rem] p-10 relative overflow-hidden group shadow-2xl shadow-blue-100">
                        <div className="relative z-10 h-full flex flex-col justify-between text-white">
                            <div className="space-y-4">
                                <div className="flex items-center space-x-2 text-blue-200">
                                    <Zap size={16} fill="currentColor" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Flash Sale</span>
                                </div>
                                <h3 className="text-4xl font-black leading-tight">Ofis uchun <br /> -20% chegirma</h3>
                            </div>
                            <Link to="/catalog?category=office" className="flex items-center space-x-2 text-xs font-black uppercase tracking-widest text-blue-200 group-hover:text-white transition-colors">
                                <span>Kolleksiyani ko'rish</span>
                                <ChevronRight size={14} />
                            </Link>
                        </div>
                        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-400/20 to-transparent"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
