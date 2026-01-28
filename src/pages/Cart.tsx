import React from 'react';
import { useTranslation } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

import CartEmptyState from '../components/cart/CartEmptyState';
import CartHeader from '../components/cart/CartHeader';
import CartItemList from '../components/cart/CartItemList';
import CartSummary from '../components/cart/CartSummary';

const Cart: React.FC = () => {
  const { t, lang } = useTranslation();
  const { cart, removeFromCart, addToCart, cartCount } = useCart();

  const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return <CartEmptyState t={t} />;
  }

  return (
    <div className="min-h-screen pt-40 pb-32 bg-[#FDFCF8]">
      <div className="container mx-auto px-6 lg:px-12">
        <CartHeader cartCount={cartCount} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <CartItemList
            cart={cart}
            lang={lang}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
          <CartSummary totalAmount={totalAmount} t={t} />
        </div>
      </div>
    </div>
  );
};

export default Cart;
