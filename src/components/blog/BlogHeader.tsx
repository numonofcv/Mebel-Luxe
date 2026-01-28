import React from 'react';

const BlogHeader: React.FC = () => {
    return (
        <section className="container mx-auto px-4 lg:px-8 pt-16">
            <div className="max-w-3xl space-y-8">
                <h1 className="text-6xl lg:text-8xl font-black italic tracking-tighter uppercase">
                    Dizayn <br /> <span className="text-blue-600">Arxivi</span>
                </h1>
                <p className="text-xl text-slate-400 font-light italic leading-relaxed">
                    Sizning uyingiz uchun professional maslahatlar, yangi tendentsiyalar va ekspertlar fikri.
                </p>
            </div>
        </section>
    );
};

export default BlogHeader;
