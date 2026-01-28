import React from 'react';
import { CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface OrderSuccessProps {
    t: (key: string) => string;
}

const OrderSuccess: React.FC<OrderSuccessProps> = ({ t }) => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center py-20 px-6">
            <div className="bg-white p-16 lg:p-24 rounded-[4rem] border border-slate-50 shadow-2xl max-w-3xl w-full text-center space-y-12 animate-in zoom-in-95 duration-500">
                <div className="w-32 h-32 bg-green-50 text-green-500 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-xl">
                    <CheckCircle size={64} strokeWidth={1.5} />
                </div>
                <div className="space-y-6">
                    <h2 className="text-6xl font-serif font-light italic tracking-tight">{t('successOrder')}</h2>
                    <p className="text-slate-400 font-light leading-relaxed italic text-xl max-w-lg mx-auto">
                        {t('orderPlacedDesc') || 'Buyurtmangiz muvaffaqiyatli qabul qilindi. Shaxsiy menejerimiz 15 daqiqa ichida siz bilan bog‘lanadi.'}
                    </p>
                </div>
                <div className="pt-8 flex flex-col sm:flex-row gap-6 justify-center">
                    <button
                        onClick={() => navigate('/')}
                        className="px-12 py-6 bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-2xl hover:bg-blue-600 transition-all shadow-xl"
                    >
                        {t('backToHome') || 'Bosh sahifaga qaytish'}
                    </button>
                    <button
                        className="px-12 py-6 bg-white border border-slate-100 text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] rounded-2xl hover:bg-slate-50 transition-all"
                    >
                        Kvitansiyani yuklab olish
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
