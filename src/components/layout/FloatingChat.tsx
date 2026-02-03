import React, { useState, useEffect, useRef } from 'react';
import {
    X, Send, User, Bot, Loader2, ExternalLink, MessageSquare
} from 'lucide-react';
const FloatingChat: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [msg, setMsg] = useState('');
    const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string, links?: { uri: string, title: string }[] }[]>([
        { role: 'bot', text: "Assalomu alaykum! MebelLuxe virtual yordamchisiman. Interyer dizayni yoki mebel tanlashda sizga qanday yordam bera olaman?" }
    ]);
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages]);

    const handleSend = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!msg.trim() || loading) return;

        const userMsg = msg.trim();
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setMsg('');
        setLoading(true);

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));

            let responseText = "Rahmat! Sizning savolingizni qabul qildik. Menejerimiz tez orada siz bilan bog'lanadi yoki yordam markazimizdan javob olasiz.";

            if (userMsg.toLowerCase().includes('dizayn') || userMsg.toLowerCase().includes('design')) {
                responseText = "Interyer dizayni bo'yicha bizning 'Dizayn Studiyamiz' (Design Studio) bo'limiga o'tib, orzuingizdagi uyni vizualizatsiya qilishingiz mumkin.";
            } else if (userMsg.toLowerCase().includes('yetkazib') || userMsg.toLowerCase().includes('shipping')) {
                responseText = "MebelLuxe platformasi orqali har qanday mebelni O'zbekiston bo'ylab bepul yetkazib berish xizmati mavjud.";
            }

            setMessages(prev => [...prev, { role: 'bot', text: responseText }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'bot', text: "Hozirda aloqa bilan bog'liq muammo yuz berdi. Iltimos, keyinroq urinib ko'ring." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 lg:bottom-8 lg:right-8 z-[100]">
            {isOpen ? (
                <div className="w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-[2rem] lg:rounded-[2.5rem] shadow-2xl border border-slate-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
                    <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg"><Bot size={20} /></div>
                            <div><h4 className="text-sm font-black">MebelLuxe Support</h4><p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest animate-pulse">Online Assistant</p></div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-xl"><X size={20} /></button>
                    </div>
                    <div ref={scrollRef} className="h-80 overflow-y-auto p-6 bg-slate-50 space-y-4 scroll-smooth">
                        {messages.map((m, i) => (
                            <div key={i} className={`flex items-start space-x-3 ${m.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${m.role === 'bot' ? 'bg-blue-100 text-blue-600' : 'bg-slate-900 text-white'}`}>
                                    {m.role === 'bot' ? <Bot size={16} /> : <User size={16} />}
                                </div>
                                <div className="max-w-[80%] space-y-2">
                                    <div className={`p-4 rounded-2xl shadow-sm text-xs font-medium leading-relaxed ${m.role === 'bot' ? 'bg-white rounded-tl-none text-slate-700' : 'bg-blue-600 rounded-tr-none text-white'}`}>
                                        {m.text || (loading && m.role === 'bot' && i === messages.length - 1 ? '...' : '')}
                                    </div>
                                    {m.links && m.links.length > 0 && (
                                        <div className="flex flex-col gap-1.5 pl-2 animate-in fade-in slide-in-from-top-2 duration-500">
                                            {m.links.map((link, idx) => (
                                                <a key={idx} href={link.uri} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-[10px] font-bold text-blue-600 hover:underline bg-blue-50/50 p-2 rounded-lg">
                                                    <ExternalLink size={10} />
                                                    <span className="truncate max-w-[150px]">{link.title}</span>
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {loading && messages[messages.length - 1].text === '' && (
                            <div className="flex items-start space-x-3">
                                <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600"><Loader2 size={16} className="animate-spin" /></div>
                                <div className="bg-white p-4 rounded-2xl rounded-tl-none border shadow-sm text-[10px] font-bold text-slate-400 uppercase tracking-widest">Izlanmoqdaman...</div>
                            </div>
                        )}
                    </div>
                    <div className="p-4 bg-white border-t border-slate-50">
                        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="relative">
                            <input
                                type="text"
                                value={msg}
                                onChange={(e) => setMsg(e.target.value)}
                                placeholder="Xabaringizni yozing..."
                                className="w-full bg-slate-100 border-none rounded-2xl py-3.5 pl-4 pr-12 text-xs outline-none focus:ring-2 focus:ring-blue-100 font-medium"
                            />
                            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 text-blue-600 hover:scale-110 transition-transform disabled:opacity-30" disabled={loading}><Send size={18} /></button>
                        </form>
                    </div>
                </div>
            ) : (
                <button
                    onClick={() => setIsOpen(true)}
                    className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl shadow-blue-500/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
                >
                    <MessageSquare size={28} className="group-hover:rotate-12 transition-transform" />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full"></span>
                </button>
            )}
        </div>
    );
};

export default FloatingChat;
