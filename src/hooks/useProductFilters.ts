import { useMemo } from 'react';
import { Product, Language } from '../types/types';

interface UseProductFiltersProps {
    products: Product[];
    activeCategory: string;
    activeStyle: string;
    selectedMaterials: string[];
    activeColor: string;
    searchQuery: string;
    sortBy: string;
    minPrice: number;
    maxPrice: number;
    activeAssembly: string;
    lang: Language;
    featuredMaterials: any[];
}

export const useProductFilters = ({
    products,
    activeCategory,
    activeStyle,
    selectedMaterials,
    activeColor,
    searchQuery,
    sortBy,
    minPrice,
    maxPrice,
    activeAssembly,
    lang,
    featuredMaterials
}: UseProductFiltersProps) => {
    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
            const matchesStyle = activeStyle === 'all' || p.style === activeStyle;
            const matchesMaterial = selectedMaterials.length === 0 || selectedMaterials.some(mId => {
                const mat = featuredMaterials.find(fm => fm.id === mId);
                if (!mat) return false;
                return p.material.en.toLowerCase().includes(mat.en.toLowerCase()) ||
                    p.material.uz.toLowerCase().includes(mat.uz.toLowerCase());
            });
            const matchesColor = activeColor === 'all' || p.color === activeColor;
            const matchesAssembly = activeAssembly === 'all' || p.assembly === activeAssembly;
            const matchesSearch =
                p.name[lang].toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.material[lang].toLowerCase().includes(searchQuery.toLowerCase());
            const matchesPrice = p.price >= minPrice && p.price <= maxPrice;
            return matchesCategory && matchesStyle && matchesMaterial && matchesColor && matchesSearch && matchesPrice && matchesAssembly;
        }).sort((a, b) => {
            if (sortBy === 'price-low') return a.price - b.price;
            if (sortBy === 'price-high') return b.price - a.price;
            return 0;
        });
    }, [products, activeCategory, activeStyle, selectedMaterials, activeColor, searchQuery, sortBy, lang, minPrice, maxPrice, activeAssembly, featuredMaterials]);

    const materialCounts = useMemo(() => {
        const counts: Record<string, number> = {};
        featuredMaterials.forEach(m => {
            counts[m.id] = products.filter(p =>
                p.material.en.toLowerCase().includes(m.en.toLowerCase()) ||
                p.material.uz.toLowerCase().includes(m.uz.toLowerCase())
            ).length;
        });
        return counts;
    }, [products, featuredMaterials]);

    return { filteredProducts, materialCounts };
};
