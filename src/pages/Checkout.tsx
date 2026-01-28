import React, { useState } from 'react';
import { useTranslation } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

import OrderSuccess from '../components/checkout/OrderSuccess';
import CheckoutHeader from '../components/checkout/CheckoutHeader';
import ShippingForm from '../components/checkout/ShippingForm';
import PaymentMethodSelector from '../components/checkout/PaymentMethodSelector';
import OrderSummarySidebar from '../components/checkout/OrderSummarySidebar';

const Checkout: React.FC = () => {
  const { t, lang } = useTranslation();
  const { cart, clearCart, cartCount } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('click');
  const [step, setStep] = useState(1);

  const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep(2);
      window.scrollTo(0, 0);
      return;
    }
    setIsSuccess(true);
    setTimeout(() => {
      clearCart();
    }, 100);
  };

  if (isSuccess) {
    return <OrderSuccess t={t} />;
  }

  return (
    <div className="min-h-screen pt-40 pb-32 bg-[#FDFCF8]">
      <div className="container mx-auto px-6 lg:px-12">
        <CheckoutHeader step={step} />

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          <div className="lg:col-span-7 space-y-12">
            {step === 1 ? (
              <ShippingForm />
            ) : (
              <PaymentMethodSelector
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
              />
            )}
          </div>

          <OrderSummarySidebar
            cart={cart}
            cartCount={cartCount}
            totalAmount={totalAmount}
            lang={lang}
            step={step}
            setStep={setStep}
          />
        </form>
      </div>
    </div>
  );
};

export default Checkout;
