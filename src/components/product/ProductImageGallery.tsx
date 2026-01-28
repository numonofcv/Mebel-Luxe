import React from 'react';
import { Box, RotateCw, Maximize2 } from 'lucide-react';

interface ProductImageGalleryProps {
    images: string[];
    productName: string;
    viewMode: 'gallery' | '360';
    setViewMode: (mode: 'gallery' | '360') => void;
    activeImg: number;
    setActiveImg: (idx: number) => void;
    rotateIndex: number;
    handleRotate: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ProductImageGallery: React.FC<ProductImageGalleryProps> = (props) => {
    const {
        images, productName, viewMode, setViewMode,
        activeImg, setActiveImg, rotateIndex, handleRotate
    } = props;

    return (
        <div className="space-y-10">
            <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden bg-white shadow-sm border border-slate-50 group">
                {viewMode === 'gallery' ? (
                    <img src={images[activeImg]} className="w-full h-full object-cover animate-in fade-in duration-700" alt={productName} />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 p-12">
                        <img src={images[0]} style={{ transform: `rotateY(${rotateIndex * 36}deg)` }} className="w-full h-full object-contain transition-transform duration-200" />
                        <div className="absolute bottom-12 w-3/4 space-y-4">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                                <span>360° Ko'rinish</span>
                                <span>Burchak: {rotateIndex * 36}°</span>
                            </div>
                            <input type="range" min="0" max="10" step="1" value={rotateIndex} onChange={handleRotate} className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                        </div>
                    </div>
                )}
                <div className="absolute top-8 left-8 flex flex-col space-y-3">
                    <button onClick={() => setViewMode('gallery')} className={`p-4 rounded-2xl shadow-xl transition-all ${viewMode === 'gallery' ? 'bg-blue-600 text-white' : 'bg-white/90 text-slate-400 hover:text-blue-600'}`}><Box size={20} /></button>
                    <button onClick={() => setViewMode('360')} className={`p-4 rounded-2xl shadow-xl transition-all ${viewMode === '360' ? 'bg-blue-600 text-white' : 'bg-white/90 text-slate-400 hover:text-blue-600'}`}><RotateCw size={20} /></button>
                    <button onClick={() => alert('AR xususiyati mobil ilovada mavjud.')} className="p-4 bg-white/90 text-slate-400 hover:text-blue-600 rounded-2xl shadow-xl transition-all"><Maximize2 size={20} /></button>
                </div>
            </div>
            <div className="flex gap-6 overflow-x-auto scroll-hide">
                {images.map((img, idx) => (
                    <button key={idx} onClick={() => { setActiveImg(idx); setViewMode('gallery'); }} className={`relative flex-shrink-0 w-28 h-28 rounded-[2rem] overflow-hidden border-2 transition-all duration-500 ${activeImg === idx && viewMode === 'gallery' ? 'border-[#8B7E66] scale-105' : 'border-transparent grayscale-[50%] opacity-40 hover:opacity-100 hover:grayscale-0'}`}><img src={img} className="w-full h-full object-cover" /></button>
                ))}
            </div>
        </div>
    );
};

export default ProductImageGallery;
