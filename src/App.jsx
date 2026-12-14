import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Toast from './components/Toast.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Checkout from './pages/Checkout.jsx';

export default function App() {
  const location = useLocation();

  // Scroll to top on route change (page-transition feel)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <CartDrawer />
      <Toast />
      <main key={location.pathname} className="page-enter flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function Account() {
  return (
    <section className="mx-auto max-w-xl px-5 pb-24 pt-40 text-center">
      <h1 className="font-serif text-4xl">Client Account</h1>
      <p className="mt-4 text-stone">
        ÉLORA client accounts open soon. Meanwhile, your bag and wishlist are saved in this browser.
      </p>
    </section>
  );
}

function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 pb-24 pt-40 text-center">
      <h1 className="font-serif text-5xl">404</h1>
      <p className="mt-4 text-stone">This page has slipped out of the collection.</p>
      <a href="#/" className="mt-6 inline-block border border-ink px-8 py-3 text-[11px] uppercase tracking-widest2 hover:bg-ink hover:text-ivory">
        Return Home
      </a>
    </section>
  );
}