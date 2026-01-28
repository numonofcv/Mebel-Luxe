import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

import LoginForm from '../components/login/LoginForm';
import SocialAuth from '../components/login/SocialAuth';

const Login: React.FC = () => {
  const { t, lang } = useTranslation();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    alert(isLogin ? "Kirish muvaffaqiyatli!" : "Ro'yxatdan o'tish muvaffaqiyatli!");
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 px-4 bg-slate-50/50">
      <div className="max-w-md w-full">
        {}
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 space-y-10">

          {}
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-200">
                <Package size={32} className="text-white" />
              </div>
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                {isLogin ? 'Xush kelibsiz!' : 'Hisob yarating'}
              </h1>
              <p className="text-slate-400 text-sm font-medium italic">
                {isLogin ? 'Sizni yana ko\'rganimizdan xursandmiz' : 'MebelLuxe hamjamiyatiga qo\'shiling'}
              </p>
            </div>
          </div>

          <LoginForm isLogin={isLogin} handleSubmit={handleSubmit} />

          {}
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
            <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest bg-white px-4 text-slate-300">yoki</div>
          </div>

          <SocialAuth />

          {}
          <p className="text-center text-xs font-medium text-slate-400">
            {isLogin ? 'Hisobingiz yo\'qmi?' : 'Hisobingiz bormi?'}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-blue-600 font-black uppercase tracking-widest hover:underline"
            >
              {isLogin ? 'Ro\'yxatdan o\'ting' : 'Kirish'}
            </button>
          </p>

        </div>

        {}
        <div className="mt-8 text-center">
          <Link to="/contact" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 hover:text-slate-600 transition-colors">
            Yordam kerakmi? Bizga murojaat qiling
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
