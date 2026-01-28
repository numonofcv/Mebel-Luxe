import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface CheckoutHeaderProps {
    step: number;
}

const CheckoutHeader: React.FC<CheckoutHeaderProps> = ({ step }) => {
    return (
        <header className="mb-20 space-y-12">
            <div className="flex items-center space-x-4 text-[9px] font-black uppercase tracking-[0.3em] text-slate-300">
                <Link to="/cart" className="hover:text-blue-600">Savat</Link>
                <ChevronRight size={14} />
                <span className="text-slate-900">Checkout</span>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-baseline gap-10">
                <h1 className="text-7xl font-serif font-light italic tracking-tight">Concierge Checkout</h1>
                <div className="flex items-center space-x-6">
                    <div className={`flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest ${step === 1 ? 'text-blue-600' : 'text-slate-300'}`}>
                        <span className={`w-8 h-8 rounded-full border flex items-center justify-center ${step === 1 ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white'}`}>1</span>
                        <span>Yetkazish</span>
                    </div>
                    <div className="w-12 h-px bg-slate-100"></div>
                    <div className={`flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest ${step === 2 ? 'text-blue-600' : 'text-slate-300'}`}>
                        <span className={`w-8 h-8 rounded-full border flex items-center justify-center ${step === 2 ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white'}`}>2</span>
                        <span>To'lov</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default CheckoutHeader;
