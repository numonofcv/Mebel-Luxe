import React from 'react';
import { Search, X, Check } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../../constants/constants';
import { Language } from '../../types/types';

interface CatalogSidebarProps {
    searchQuery: string;
    setSearchQuery: (q: string) => void;
    updateParam: (key: string, value: string) => void;
    activeCategory: string;
    lang: Language;
    featuredMaterials: any[];
    selectedMaterials: string[];
    toggleMaterial: (id: string) => void;
    materialCounts: Record<string, number>;
    minPrice: number;
    maxPrice: number;
    sortBy: string;
    setSortBy: (val: string) => void;
    clearAllFilters: () => void;
}

const CatalogSidebar: React.FC<CatalogSidebarProps> = (props) => {
    const {
        searchQuery, setSearchQuery, updateParam, activeCategory, lang,
        featuredMaterials, selectedMaterials, toggleMaterial, materialCounts,
        minPrice, maxPrice, sortBy, setSortBy, clearAllFilters
    } = props;

    return (
        <aside className="lg:col-span-3 space-y-8">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-10">
                <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Qidiruv</h4>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Izlash..."
                            className="w-full bg-slate-50 border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/10 outline-none"
                            value={searchQuery}
                            onChange={(e) => { setSearchQuery(e.target.value); updateParam('q', e.target.value); }}
                        />
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>
                </div>

                <div className="space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Toifalar</h4>
                    <div className="flex flex-col space-y-2">
                        <button onClick={() => updateParam('category', 'all')} className={`text-sm text-left px-3 py-2 rounded-xl transition-all flex justify-between items-center ${activeCategory === 'all' ? 'bg-blue-50 text-blue-600 font-black' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
                            <span>Barchasi</span>
                            <span className="text-[10px] opacity-50">{PRODUCTS.length}</span>
                        </button>
                        {CATEGORIES.map(cat => (
                            <button key={cat.id} onClick={() => updateParam('category', cat.slug)} className={`text-sm text-left px-3 py-2 rounded-xl transition-all flex justify-between items-center ${activeCategory === cat.slug ? 'bg-blue-50 text-blue-600 font-black' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
                                <span>{cat.name[lang]}</span>
                                <span className="text-[10px] opacity-50">{PRODUCTS.filter(p => p.category === cat.slug).length}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Materiallar</h4>
                    <div className="grid grid-cols-1 gap-2">
                        {featuredMaterials.map(m => {
                            const isSelected = selectedMaterials.includes(m.id);
                            return (
                                <button key={m.id} onClick={() => toggleMaterial(m.id)} className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all border ${isSelected ? 'bg-blue-600 text-white border-transparent shadow-lg shadow-blue-100' : 'bg-white text-slate-500 border-slate-50 hover:border-slate-200'}`}>
                                    <div className="flex items-center space-x-3">
                                        <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${isSelected ? 'bg-white border-white' : 'border-slate-300'}`}>
                                            {isSelected && <Check size={10} className="text-blue-600" />}
                                        </div>
                                        <span>{m[lang]}</span>
                                    </div>
                                    <span className={`text-[10px] opacity-50 ${isSelected ? 'text-white' : ''}`}>{materialCounts[m.id]}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Narx (UZS)</h4>
                    <div className="grid grid-cols-2 gap-3">
                        <input type="number" placeholder="Min" className="w-full bg-slate-50 border-none rounded-xl py-2 px-3 text-xs outline-none" value={minPrice} onChange={(e) => updateParam('minPrice', e.target.value)} />
                        <input type="number" placeholder="Max" className="w-full bg-slate-50 border-none rounded-xl py-2 px-3 text-xs outline-none" value={maxPrice === 50000000 ? '' : maxPrice} onChange={(e) => updateParam('maxPrice', e.target.value)} />
                    </div>
                </div>

                <div className="space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Saralash</h4>
                    <select className="w-full bg-slate-50 rounded-xl px-4 py-3 text-sm font-bold outline-none border-none focus:ring-2 focus:ring-blue-100" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="newest">Yangi qo'shilganlar</option>
                        <option value="price-low">Narxi: Arzonroq</option>
                        <option value="price-high">Narxi: Qimmatroq</option>
                    </select>
                </div>

                <button onClick={clearAllFilters} className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-red-500 transition-colors flex items-center justify-center space-x-2 border-t mt-4 pt-6">
                    <X size={14} />
                    <span>Tozalash</span>
                </button>
            </div>
        </aside>
    );
};

export default CatalogSidebar;
