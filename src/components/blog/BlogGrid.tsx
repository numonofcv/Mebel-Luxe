import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

interface Post {
    id: number;
    title: string;
    date: string;
    img: string;
    cat: string;
}

interface BlogGridProps {
    posts: Post[];
}

const BlogGrid: React.FC<BlogGridProps> = ({ posts }) => {
    return (
        <section className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {posts.map(post => (
                    <div key={post.id} className="group bg-white border border-slate-100 rounded-[3.5rem] overflow-hidden hover:shadow-2xl hover:shadow-blue-500/5 transition-all">
                        <div className="h-80 overflow-hidden relative">
                            <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" />
                            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 shadow-sm border border-white">{post.cat}</div>
                        </div>
                        <div className="p-12 space-y-8">
                            <div className="flex items-center space-x-4 text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                                <Calendar size={14} />
                                <span>{post.date}</span>
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 italic leading-tight group-hover:text-blue-600 transition-colors">{post.title}</h3>
                            <button className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 flex items-center group-hover:text-blue-600 transition-all">
                                Batafsil <ArrowRight size={16} className="ml-3 group-hover:translate-x-2 transition-transform" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default BlogGrid;
