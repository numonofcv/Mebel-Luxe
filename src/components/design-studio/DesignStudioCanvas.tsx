import React from 'react';
import { Download, Share2, Loader2, Sparkles, Info, Layout, Box, Palette } from 'lucide-react';

interface DesignStudioCanvasProps {
    generatedImage: string | null;
    isGenerating: boolean;
    error: string | null;
    setError: (err: string | null) => void;
}

const DesignStudioCanvas: React.FC<DesignStudioCanvasProps> = ({ generatedImage, isGenerating, error, setError }) => {
    return (
        <div className="relative aspect-video rounded-[4rem] bg-white border border-slate-100 overflow-hidden shadow-2xl group flex flex-col items-center justify-center">
            {generatedImage ? (
                <>
                    <img src={generatedImage} className="w-full h-full object-cover animate-in fade-in duration-1000" alt="Generated Interior" />
                    <div className="absolute bottom-8 right-8 flex space-x-4 opacity-0 group-hover:opacity-100 transition-all">
                        <button
                            onClick={() => {
                                const link = document.createElement('a');
                                link.href = generatedImage;
                                link.download = 'MebelLuxe-Design.png';
                                link.click();
                            }}
                            className="p-4 bg-white/90 backdrop-blur-md text-slate-900 rounded-2xl shadow-xl hover:bg-blue-600 hover:text-white transition-all"
                        >
                            <Download size={20} />
                        </button>
                        <button className="p-4 bg-white/90 backdrop-blur-md text-slate-900 rounded-2xl shadow-xl hover:bg-blue-600 hover:text-white transition-all">
                            <Share2 size={20} />
                        </button>
                    </div>
                </>
            ) : isGenerating ? (
                <div className="text-center space-y-6">
                    <div className="relative">
                        <Loader2 size={64} className="animate-spin text-blue-600 opacity-20" />
                        <Sparkles size={24} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600 animate-pulse" />
                    </div>
                    <div className="space-y-2">
                        <p className="text-xl font-black italic text-slate-300 uppercase tracking-tighter">Sizning interyeringiz tayyorlanmoqda...</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bu taxminan 10-20 soniya vaqt olishi mumkin</p>
                    </div>
                </div>
            ) : error ? (
                <div className="text-center p-12 space-y-6">
                    <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto"><Info size={32} /></div>
                    <p className="text-slate-400 italic font-medium">{error}</p>
                    <button onClick={() => setError(null)} className="text-xs font-black text-blue-600 uppercase tracking-widest hover:underline">Qayta urinish</button>
                </div>
            ) : (
                <div className="text-center space-y-10 p-12">
                    <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                        <Layout size={48} className="text-slate-200" />
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-3xl font-black text-slate-200 tracking-tighter uppercase italic">Dizayn Maydoni</h3>
                        <p className="text-slate-400 font-light italic leading-relaxed max-w-sm mx-auto">Tavsifni kiriting va bizning tizimimiz bir necha soniya ichida uni vizualizatsiya qiladi.</p>
                    </div>
                    <div className="flex justify-center space-x-3 text-[9px] font-black uppercase tracking-widest text-slate-300">
                        <div className="flex items-center space-x-2"><Box size={14} /> <span>3D Sifat</span></div>
                        <div className="flex items-center space-x-2"><Palette size={14} /> <span>HD Textures</span></div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DesignStudioCanvas;
