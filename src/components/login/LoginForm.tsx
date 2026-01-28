import React, { useState } from 'react';
import { Smartphone, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

interface LoginFormProps {
    isLogin: boolean;
    handleSubmit: (e: React.FormEvent) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ isLogin, handleSubmit }) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-4">Telefon raqam</label>
                    <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors">
                            <Smartphone size={18} />
                        </div>
                        <input
                            required
                            type="tel"
                            defaultValue="+998 "
                            placeholder="+998 90 123 45 67"
                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-4">Parol</label>
                    <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors">
                            <Lock size={18} />
                        </div>
                        <input
                            required
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-12 text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-600"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>
            </div>

            {isLogin && (
                <div className="flex justify-end">
                    <button type="button" className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-700">Parolni unutdingizmi?</button>
                </div>
            )}

            <button
                type="submit"
                className="w-full h-16 bg-blue-600 text-white text-[11px] font-black uppercase tracking-[0.3em] rounded-2xl hover:bg-blue-700 active:scale-95 transition-all shadow-xl shadow-blue-100 flex items-center justify-center space-x-3 group"
            >
                <span>{isLogin ? 'Tizimga kirish' : 'Ro\'yxatdan o\'tish'}</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
        </form>
    );
};

export default LoginForm;
