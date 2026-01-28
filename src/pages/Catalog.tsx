import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from '../contexts/LanguageContext';
import { useWishlist } from '../contexts/WishlistContext';
import { PRODUCTS, CATEGORIES } from '../constants/constants';

import CatalogHeader from '../components/catalog/CatalogHeader';
import CatalogSidebar from '../components/catalog/CatalogSidebar';
import ProductGrid from '../components/catalog/ProductGrid';
import CompareToolbar from '../components/catalog/CompareToolbar';
import CompareModal from '../components/catalog/CompareModal';

import { useProductFilters } from '../hooks/useProductFilters';

const Catalog: React.FC = () => {
  const { lang } = useTranslation();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const activeCategory = searchParams.get('category') || 'all';
  const activeStyle = searchParams.get('style') || 'all';
  const activeMaterialRaw = searchParams.get('material') || '';
  const activeColor = searchParams.get('color') || 'all';
  const activeAssembly = searchParams.get('assembly') || 'all';
  const minPrice = parseInt(searchParams.get('minPrice') || '0');
  const maxPrice = parseInt(searchParams.get('maxPrice') || '50000000');

  const selectedMaterials = useMemo(() =>
    activeMaterialRaw ? activeMaterialRaw.split(',') : [],
    [activeMaterialRaw]);

  const featuredMaterials = [
    { id: 'oak', en: 'Oak', uz: 'Eman', ru: 'Дуб' },
    { id: 'walnut', en: 'Walnut', uz: 'Yong\'oq', ru: 'Орех' },
    { id: 'velvet', en: 'Velvet', uz: 'Baxmal', ru: 'Бархат' },
    { id: 'metal', en: 'Metal', uz: 'Metal', ru: 'Металл' },
  ];

  const { filteredProducts, materialCounts } = useProductFilters({
    products: PRODUCTS,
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
  });

  const updateParam = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'all' || !value) newParams.delete(key);
    else newParams.set(key, value);
    setSearchParams(newParams);
  };

  const toggleMaterial = (mId: string) => {
    const newParams = new URLSearchParams(searchParams);
    let current = [...selectedMaterials];
    if (current.includes(mId)) current = current.filter(id => id !== mId);
    else current = [...current, mId];
    if (current.length === 0) newParams.delete('material');
    else newParams.set('material', current.join(','));
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
    setSearchQuery('');
  };

  const toggleCompare = (id: string) => {
    setCompareIds(prev => {
      if (prev.includes(id)) return prev.filter(pId => pId !== id);
      if (prev.length >= 4) {
        alert("Maksimal 4 ta mahsulotni solishtirish mumkin.");
        return prev;
      }
      return [...prev, id];
    });
  };

  const comparedProducts = PRODUCTS.filter(p => compareIds.includes(p.id));

  return (
    <div className="min-h-screen pb-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <CatalogHeader viewMode={viewMode} setViewMode={setViewMode} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <CatalogSidebar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            updateParam={updateParam}
            activeCategory={activeCategory}
            lang={lang}
            featuredMaterials={featuredMaterials}
            selectedMaterials={selectedMaterials}
            toggleMaterial={toggleMaterial}
            materialCounts={materialCounts}
            minPrice={minPrice}
            maxPrice={maxPrice}
            sortBy={sortBy}
            setSortBy={setSortBy}
            clearAllFilters={clearAllFilters}
          />
          <main className="lg:col-span-9 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm font-bold text-slate-500">
              <span><span className="text-slate-900">{filteredProducts.length}</span> ta mahsulot topildi</span>
            </div>
            <ProductGrid
              viewMode={viewMode}
              filteredProducts={filteredProducts}
              lang={lang}
              toggleWishlist={toggleWishlist}
              isInWishlist={isInWishlist}
              toggleCompare={toggleCompare}
              compareIds={compareIds}
            />
          </main>
        </div>
      </div>
      {compareIds.length > 0 && (
        <CompareToolbar
          compareIds={compareIds}
          comparedProducts={comparedProducts}
          toggleCompare={toggleCompare}
          setShowCompareModal={setShowCompareModal}
        />
      )}
      {showCompareModal && (
        <CompareModal
          setShowCompareModal={setShowCompareModal}
          comparedProducts={comparedProducts}
          lang={lang}
        />
      )}
    </div>
  );
};

export default Catalog;
