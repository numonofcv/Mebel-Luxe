import React from 'react';
import { Smartphone, CreditCard, Wallet, Lock, CheckCircle } from 'lucide-react';

interface PaymentMethodSelectorProps {
    paymentMethod: string;
    setPaymentMethod: (id: string) => void;
}

const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({ paymentMethod, setPaymentMethod }) => {
    const methods = [
        { id: 'click', name: 'Click', icon: <Smartphone size={24} />, desc: 'Mobil ilova orqali' },
        { id: 'payme', name: 'Payme', icon: <Smartphone size={24} />, desc: 'Elektron hamyon' },
        { id: 'card', name: 'Bank Kartasi', icon: <CreditCard size={24} />, desc: 'Visa, UzCard, Humo' },
        { id: 'cash', name: 'Naqd pul', icon: <Wallet size={24} />, desc: 'Yetkazib berishda' }
    ];

    return (
        <div className="bg-white p-12 lg:p-16 rounded-[4rem] border border-slate-50 shadow-2xl space-y-12 animate-in slide-in-from-right-8 duration-500">
            <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-[1.5rem] flex items-center justify-center shadow-sm">
                    <Smartphone size={28} />
                </div>
                <h3 className="text-4xl font-serif font-light italic tracking-tight">To'lov usuli</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {methods.map(method => (
                    <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`p-8 border-2 rounded-[2.5rem] flex items-start space-x-6 transition-all relative ${paymentMethod === method.id ? 'border-blue-600 bg-blue-50/50 shadow-lg shadow-blue-500/5' : 'border-slate-50 hover:border-slate-100 bg-slate-50/30'}`}
                    >
                        <div className={`p-4 rounded-2xl ${paymentMethod === method.id ? 'bg-blue-600 text-white' : 'bg-white text-slate-300'}`}>
                            {method.icon}
                        </div>
                        <div className="text-left space-y-1">
                            <span className={`block text-lg font-serif italic ${paymentMethod === method.id ? 'text-blue-600' : 'text-slate-900'}`}>{method.name}</span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{method.desc}</span>
                        </div>
                        {paymentMethod === method.id && (
                            <div className="absolute top-6 right-6 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center"><CheckCircle size={14} /></div>
                        )}
                    </button>
                ))}
            </div>

            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <Lock size={14} />
                    <span>Xavfsizlik kafolati</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed italic">
                    Barcha to'lovlar xavfsiz SSL protokoli orqali amalga oshiriladi. Karta ma'lumotlaringiz bizning serverda saqlanmaydi.
                </p>
            </div>
        </div>
    );
};

export default PaymentMethodSelector;
