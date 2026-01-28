import React from 'react';
import { Chrome, Github } from 'lucide-react';

const SocialAuth: React.FC = () => {
    return (
        <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center space-x-3 py-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all group">
                <Chrome size={20} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Google</span>
            </button>
            <button className="flex items-center justify-center space-x-3 py-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all group">
                <Github size={20} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Github</span>
            </button>
        </div>
    );
};

export default SocialAuth;
