import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, User, ArrowRight } from 'lucide-react';

const BlogPreview: React.FC = () => {
    const blogPosts = [
        { id: 1, title: 'Zamonaviy uy uchun 5 ta interyer g‘oyasi', date: '12.05.2024', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800' },
        { id: 2, title: 'Mebel parvarishi bo‘yicha qo‘llanma', date: '08.05.2024', img: 'https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&q=80&w=800' },
    ];

    return (
        <section className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
                <div className="space-y-4">
                    <div className="h-1.5 w-16 bg-slate-900 rounded-full"></div>
                    <h2 className="text-3xl lg:text-5xl font-black tracking-tight text-slate-900 uppercase">Dizayn Blog</h2>
                </div>
                <Link to="/blog" className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 hover:text-blue-600 flex items-center group transition-colors">
                    <span>Barcha maqolalar</span>
                    <ChevronRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {blogPosts.map(post => (
                    <Link key={post.id} to="/blog" className="group flex flex-col lg:flex-row bg-white border border-slate-100 rounded-[3.5rem] overflow-hidden hover:shadow-2xl hover:shadow-slate-100 transition-all">
                        <div className="lg:w-1/2 aspect-[4/3] lg:aspect-auto overflow-hidden">
                            <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
                        </div>
                        <div className="lg:w-1/2 p-6 lg:p-12 flex flex-col justify-between">
                            <div className="space-y-6">
                                <div className="flex items-center space-x-4 text-[10px] font-black uppercase tracking-widest text-blue-600">
                                    <Calendar size={14} />
                                    <span>{post.date}</span>
                                    <span className="w-4 h-px bg-blue-600/30"></span>
                                    <User size={14} />
                                    <span>Admin</span>
                                </div>
                                <h3 className="text-2xl lg:text-3xl font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-tight italic">
                                    {post.title}
                                </h3>
                            </div>
                            <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 group-hover:text-blue-600 pt-8 border-t border-slate-50">
                                <span>O'qish</span>
                                <ArrowRight size={16} />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default BlogPreview;
