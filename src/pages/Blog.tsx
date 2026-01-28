import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

import BlogHeader from '../components/blog/BlogHeader';
import BlogGrid from '../components/blog/BlogGrid';

const Blog: React.FC = () => {
    const posts = [
        { id: 1, title: 'Zamonaviy uy uchun 5 ta interyer g‘oyasi', date: '12.05.2024', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800', cat: 'Interyer' },
        { id: 2, title: 'Mebel parvarishi bo‘yicha qo‘llanma', date: '08.05.2024', img: 'https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&q=80&w=800', cat: 'Maslahatlar' },
        { id: 3, title: 'Minimalizm uslubidagi oshxona jihozlari', date: '01.05.2024', img: 'https://images.unsplash.com/photo-1556911223-e2552026354a?auto=format&fit=crop&q=80&w=800', cat: 'Oshxona' },
        { id: 4, title: 'Yotoqxona yoritish tizimini to\'g\'ri tanlash', date: '28.04.2024', img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800', cat: 'Yoritish' },
    ];

    return (
        <div className="pb-32 space-y-24 animate-in fade-in duration-700">
            <BlogHeader />
            <BlogGrid posts={posts} />
        </div>
    );
};

export default Blog;
