import React from 'react';
import { MapPin, Clock } from 'lucide-react';

const ShowroomHero: React.FC = () => {
    return (
        <section className="container mx-auto px-4 lg:px-8 pt-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                <div className="space-y-12">
                    <div className="space-y-8">
                        <div className="inline-flex items-center space-x-3 bg-blue-50 px-6 py-3 rounded-full text-blue-600">
                            <MapPin size={16} />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Showroom Gallery</span>
                        </div>
                        <h1 className="text-6xl lg:text-8xl font-black tracking-tighter italic leading-[0.9] uppercase">
                            Haqiqiy <br /> <span className="text-blue-600">Tuyg'u</span>
                        </h1>
                        <p className="text-xl text-slate-400 font-light italic leading-relaxed max-w-lg">
                            Mebelni tanlashdan oldin uni ko'rish va his qilish juda muhim. Bizning ko'rgazma zallarimizda har bir detal professional dizaynerlar tomonidan ishlangan.
                        </p>
                    </div>
                    <div className="space-y-8">
                        <div className="flex items-center space-x-8 p-10 bg-white border border-slate-100 rounded-[3rem] shadow-sm hover:shadow-xl transition-all group">
                            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                                <MapPin size={28} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold italic uppercase tracking-tighter">Bosh Ofis</h4>
                                <p className="text-slate-400 italic font-medium">Tashkent sh., Shayxontohur tumani</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-8 p-10 bg-white border border-slate-100 rounded-[3rem] shadow-sm hover:shadow-xl transition-all group">
                            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                                <Clock size={28} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold italic uppercase tracking-tighter">Ish vaqti</h4>
                                <p className="text-slate-400 italic font-medium">Har kuni: 09:00 — 21:00 (Dam olishsiz)</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="relative aspect-[3/4] rounded-[4rem] overflow-hidden shadow-2xl group">
                    <img src="https://images.unsplash.com/photo-1583847268964-b28dc2f51ac9?auto=format&fit=crop&q=80&w=1200" alt="Showroom" className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <button className="px-12 py-6 bg-white/90 backdrop-blur-xl text-slate-900 text-[11px] font-black uppercase tracking-[0.4em] rounded-2xl shadow-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105 active:scale-95 border border-white">3D Virtual Sayohat</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ShowroomHero;
