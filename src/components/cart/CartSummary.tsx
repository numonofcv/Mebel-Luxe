import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CartSummaryProps {
    totalAmount: number;
    t: (key: string) => string;
}

const CartSummary: React.FC<CartSummaryProps> = ({ totalAmount, t }) => {
    return (
        <aside className="lg:col-span-4 lg:sticky lg:top-40 h-fit">
            <div className="bg-[#1A1A1A] text-white p-12 rounded-[4rem] space-y-10 shadow-2xl">
                <h3 className="text-3xl font-serif font-light italic">{t('orderSummary') || 'Investment'}</h3>

                <div className="space-y-6 border-y border-white/10 py-10 text-sm font-light text-white/70">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="text-white font-medium">{totalAmount.toLocaleString('uz-UZ')} UZS</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Concierge Delivery</span>
                        <span className="text-[#8B7E66] font-medium">Complimentary</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Insurance</span>
                        <span className="text-[#8B7E66] font-medium">Included</span>
                    </div>
                </div>

                <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Total Amount</span>
                    <span className="text-4xl font-serif font-bold text-[#8B7E66]">{totalAmount.toLocaleString('uz-UZ')}</span>
                </div>

                <Link
                    to="/checkout"
                    className="group flex items-center justify-center space-x-4 w-full py-6 bg-white text-[#1A1A1A] text-[10px] font-black uppercase tracking-[0.4em] rounded-full hover:bg-[#8B7E66] hover:text-white transition-all shadow-xl"
                >
                    <span>{t('checkout')}</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>

                <p className="text-[9px] font-medium text-white/30 text-center tracking-widest leading-relaxed uppercase">
                    Secured by Marketplace Grade <br /> SSL Encryption
                </p>
            </div>
        </aside>
    );
};

export default CartSummary;
