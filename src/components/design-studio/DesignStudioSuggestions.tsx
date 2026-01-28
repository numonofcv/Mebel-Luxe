import React from 'react';

interface Suggestion {
    uz: string;
    en: string;
}

interface DesignStudioSuggestionsProps {
    suggestions: Suggestion[];
    setPrompt: (p: string) => void;
}

const DesignStudioSuggestions: React.FC<DesignStudioSuggestionsProps> = ({ suggestions, setPrompt }) => {
    return (
        <div className="space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-300">G'oyalar uchun</h4>
            <div className="grid grid-cols-1 gap-3">
                {suggestions.map((s, i) => (
                    <button
                        key={i}
                        onClick={() => setPrompt(s.uz)}
                        className="p-4 bg-white border border-slate-50 rounded-2xl text-left hover:border-blue-100 hover:bg-blue-50/20 transition-all group"
                    >
                        <p className="text-xs font-bold text-slate-600 group-hover:text-blue-600 italic">"{s.uz}"</p>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default DesignStudioSuggestions;
