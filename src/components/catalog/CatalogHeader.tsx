import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, LayoutGrid, LayoutList } from 'lucide-react';

interface CatalogHeaderProps {
    viewMode: 'grid' | 'list';
    setViewMode: (mode: 'grid' | 'list') => void;
}

const CatalogHeader: React.FC<CatalogHeaderProps> = ({ viewMode, setViewMode }) => {
    return (
        <header className="mb-12">
            <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">
                <Link to="/" className="hover:text-blue-600">Asosiy</Link>
                <ChevronRight size={12} />
                <span className="text-slate-900">Marketplace Katalog</span>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <h1 className="text-5xl font-black tracking-tight text-slate-900">Barcha Mahsulotlar</h1>
                <div className="flex items-center bg-white p-2 rounded-2xl border shadow-sm">
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-slate-500'}`}
                    >
                        <LayoutGrid size={20} />
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        className={`p-2.5 rounded-xl transition-all ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-slate-500'}`}
                    >
                        <LayoutList size={20} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default CatalogHeader;
