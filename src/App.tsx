import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import PromotionalBanner from "./components/PromotionalBanner";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import QuickViewModal from "./components/QuickViewModal";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-teal-500 selection:text-white antialiased transition-colors duration-300">
      {/* Render Navbar on top of all sheets */}
      <Navbar />
      <main className="animate-fade-in duration-500">
        <Hero />
        <Categories />
        <Products />
        <PromotionalBanner />
        <Testimonials />
        <FAQ />
        <Footer />
      </main>
      {/* Persistent overlays */}
      <CartDrawer />
      <QuickViewModal />
    </div>
  );
}
