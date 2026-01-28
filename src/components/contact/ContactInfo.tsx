import React from 'react';
import { Phone, Mail } from 'lucide-react';

const ContactInfo: React.FC = () => {
    return (
        <div className="space-y-16">
            <div className="space-y-8">
                <h1 className="text-6xl lg:text-8xl font-black italic tracking-tighter uppercase leading-[0.9]">
                    Aloqa <br /> <span className="text-blue-600">Markazi</span>
                </h1>
                <p className="text-xl text-slate-400 font-light italic leading-relaxed max-w-md">
                    Savollaringiz bormi? Bizning mutaxassislarimiz har qanday mebel va dizayn masalasida sizga yordam berishga tayyor.
                </p>
            </div>
            <div className="grid grid-cols-1 gap-12">
                <div className="flex items-center space-x-10 group">
                    <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2.5rem] flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                        <Phone size={40} />
                    </div>
                    <div className="space-y-1">
                        <h4 className="text-2xl font-black italic uppercase tracking-tighter">Call-markaz</h4>
                        <p className="text-xl text-slate-400 italic font-medium hover:text-blue-600 transition-colors">+998 71 123 45 67</p>
                    </div>
                </div>
                <div className="flex items-center space-x-10 group">
                    <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2.5rem] flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                        <Mail size={40} />
                    </div>
                    <div className="space-y-1">
                        <h4 className="text-2xl font-black italic uppercase tracking-tighter">Elektron pochta</h4>
                        <p className="text-xl text-slate-400 italic font-medium hover:text-blue-600 transition-colors">info@mebelluxe.uz</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactInfo;
