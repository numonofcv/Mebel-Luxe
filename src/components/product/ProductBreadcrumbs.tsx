import React from 'react';
import { Link } from 'react-router-dom';

interface ProductBreadcrumbsProps {
    productName: string;
    lang: string;
    t: (key: string) => string;
}

const ProductBreadcrumbs: React.FC<ProductBreadcrumbsProps> = ({ productName, t }) => {
    return (
        <div className="container mx-auto px-6 lg:px-12 mb-16">
            <div className="flex items-center space-x-4 text-[9px] font-black uppercase tracking-[0.2em] text-slate-300">
                <Link to="/" className="hover:text-[#8B7E66]">{t('home')}</Link>
                <span className="w-4 h-[1px] bg-slate-200"></span>
                <Link to="/catalog" className="hover:text-[#8B7E66]">{t('products')}</Link>
                <span className="w-4 h-[1px] bg-slate-200"></span>
                <span className="text-slate-900">{productName}</span>
            </div>
        </div>
    );
};

export default ProductBreadcrumbs;
