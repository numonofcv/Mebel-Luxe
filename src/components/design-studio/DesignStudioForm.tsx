import React from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

interface DesignStudioFormProps {
    prompt: string;
    setPrompt: (p: string) => void;
    isGenerating: boolean;
    handleGenerate: (e: React.FormEvent) => void;
}

const DesignStudioForm: React.FC<DesignStudioFormProps> = ({ prompt, setPrompt, isGenerating, handleGenerate }) => {
    return (
        <form onSubmit={handleGenerate} className="space-y-6 bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40">
            <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Dizayn tavsifi</label>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Masalan: Skandinavcha uslubdagi yorug' mehmonxona..."
                    className="w-full h-32 px-6 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-100 font-bold text-sm italic transition-all"
                />
            </div>

            <button
                type="submit"
                disabled={isGenerating || !prompt.trim()}
                className="w-full py-6 bg-slate-900 text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-2xl shadow-2xl hover:bg-blue-600 disabled:opacity-30 transition-all flex items-center justify-center space-x-3 group"
            >
                {isGenerating ? (
                    <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Yaratilmoqda...</span>
                    </>
                ) : (
                    <>
                        <span>Vizualizatsiya Yaratish</span>
                        <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
                    </>
                )}
            </button>
        </form>
    );
};

export default DesignStudioForm;
