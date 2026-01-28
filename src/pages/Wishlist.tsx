import React from 'react';
import { useTranslation } from '../contexts/LanguageContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';

import WishlistEmptyState from '../components/wishlist/WishlistEmptyState';
import WishlistHeader from '../components/wishlist/WishlistHeader';
import WishlistItemGrid from '../components/wishlist/WishlistItemGrid';

const Wishlist: React.FC = () => {
  const { t, lang } = useTranslation();
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return <WishlistEmptyState t={t} />;
  }

  return (
    <div className="min-h-screen pt-40 pb-32 bg-[#FDFCF8]">
      <div className="container mx-auto px-6 lg:px-12">
        <WishlistHeader t={t} count={wishlist.length} />
        <WishlistItemGrid
          wishlist={wishlist}
          lang={lang}
          toggleWishlist={toggleWishlist}
          addToCart={addToCart as any}
        />
      </div>
    </div>
  );
};

export default Wishlist;
