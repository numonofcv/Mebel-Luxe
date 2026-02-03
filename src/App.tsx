import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

import { LanguageProvider } from './contexts/LanguageContext';
import { CartProvider } from './contexts/CartContext';
import { WishlistProvider } from './contexts/WishlistContext';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingChat from './components/layout/FloatingChat';

import ScrollToTop from './utils/ScrollToTop';

import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Wishlist from './pages/Wishlist';
import DesignStudio from './pages/DesignStudio';
import About from './pages/About';
import Blog from './pages/Blog';
import Showroom from './pages/Showroom';
import Contact from './pages/Contact';
import Designers from './pages/Designers';
import Dealers from './pages/Dealers';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col bg-[#F8FAFC] overflow-x-hidden">
              <Navbar />
              <main className="flex-grow pt-[140px] lg:pt-[180px] overflow-x-hidden">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/catalog" element={<Catalog />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/showroom" element={<Showroom />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/designers" element={<Designers />} />
                  <Route path="/dealers" element={<Dealers />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/design-studio" element={<DesignStudio />} />
                </Routes>
              </main>
              <Footer />
              <FloatingChat />
            </div>
          </Router>
        </WishlistProvider>
      </CartProvider>
    </LanguageProvider>
  );
};

export default App;
