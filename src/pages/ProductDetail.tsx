import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { PRODUCTS } from '../constants/constants';

import ProductBreadcrumbs from '../components/product/ProductBreadcrumbs';
import ProductImageGallery from '../components/product/ProductImageGallery';
import ProductInfo from '../components/product/ProductInfo';
import ProductDetailsTab from '../components/product/ProductDetailsTab';
import ProductReviews from '../components/product/ProductReviews';

const ProductDetail: React.FC = () => {
   const { id } = useParams();
   const { t, lang } = useTranslation();
   const { addToCart } = useCart();
   const { toggleWishlist, isInWishlist } = useWishlist();
   const [quantity, setQuantity] = useState(1);
   const [activeImg, setActiveImg] = useState(0);
   const [viewMode, setViewMode] = useState<'gallery' | '360'>('gallery');
   const [rotateIndex, setRotateIndex] = useState(0);

   const product = PRODUCTS.find(p => p.id === id);

   if (!product) return null;

   const handleRotate = (e: React.ChangeEvent<HTMLInputElement>) => {
      setRotateIndex(parseInt(e.target.value));
   };

   const reviews = [
      { id: 1, user: "Azizbek M.", date: "20.04.2024", rating: 5, comment: "Sifati kutganimdan ham a'lo. Baxmal matosi juda yumshoq va premium ko'rinadi.", likes: 12 },
      { id: 2, user: "Elena K.", date: "15.04.2024", rating: 4, comment: "Juda chiroyli dizayn. Faqat yetkazib berish bir kun kechikdi, lekin mebel o'zi super.", likes: 5 },
      { id: 3, user: "Sardor R.", date: "10.04.2024", rating: 5, comment: "Loft uslubidagi interyerim uchun aynan shu kerak edi. Rahmat!", likes: 8 }
   ];

   return (
      <div className="pt-40 pb-32 bg-[#FDFCF8]">
         <ProductBreadcrumbs productName={product.name[lang]} lang={lang} t={t} />

         <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
               <ProductImageGallery
                  images={product.images}
                  productName={product.name[lang]}
                  viewMode={viewMode}
                  setViewMode={setViewMode}
                  activeImg={activeImg}
                  setActiveImg={setActiveImg}
                  rotateIndex={rotateIndex}
                  handleRotate={handleRotate}
               />
               <ProductInfo
                  product={product}
                  lang={lang}
                  t={t}
                  quantity={quantity}
                  setQuantity={setQuantity}
                  addToCart={addToCart}
                  toggleWishlist={toggleWishlist}
                  isInWishlist={isInWishlist}
               />
            </div>

            <div className="mt-48 pt-24 border-t border-slate-100">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
                  <ProductDetailsTab />
                  <ProductReviews reviews={reviews} />
               </div>
            </div>
         </div>
      </div>
   );
};

export default ProductDetail;
