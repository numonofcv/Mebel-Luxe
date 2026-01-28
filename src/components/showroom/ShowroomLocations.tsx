import React from 'react';
import { MapPin, Building2 } from 'lucide-react';

interface Location {
    city: string;
    address: string;
    phone: string;
    hours: string;
}

interface ShowroomLocationsProps {
    locations: Location[];
}

const ShowroomLocations: React.FC<ShowroomLocationsProps> = ({ locations }) => {
    return (
        <section className="container mx-auto px-4 lg:px-8">
            <div className="bg-white p-12 lg:p-24 rounded-[4rem] border border-slate-100 shadow-sm space-y-20">
                <div className="text-center space-y-4">
                    <h3 className="text-5xl font-black italic tracking-tighter uppercase">Hududiy Do'konlarimiz</h3>
                    <p className="text-slate-400 italic font-medium">Sizga yaqin bo'lgan manzilda biz bilan uchrashing</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {locations.map(loc => (
                        <div key={loc.city} className="p-12 bg-slate-50 rounded-[3.5rem] space-y-8 border border-slate-100 group hover:bg-slate-900 transition-all duration-500">
                            <div className="flex justify-between items-start">
                                <h4 className="text-3xl font-black italic uppercase tracking-tighter group-hover:text-blue-500 transition-colors">{loc.city}</h4>
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                                    <Building2 size={24} />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-start space-x-3">
                                    <MapPin size={16} className="text-blue-600 flex-shrink-0 mt-1" />
                                    <p className="text-sm text-slate-500 group-hover:text-slate-300 italic font-medium leading-relaxed">{loc.address}</p>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <p className="text-sm text-slate-900 group-hover:text-white font-black">{loc.phone}</p>
                                </div>
                            </div>
                            <button className="w-full py-5 bg-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">Xaritada ko'rish</button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ShowroomLocations;
