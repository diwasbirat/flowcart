"use client";
import {
  CartDrawer,
  Categories,
  FAQ,
  Footer,
  Hero,
  Navbar,
  Products,
  PromotionalBanner,
  QuickViewModal,
  Testimonials,
} from "../components";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Products />
        <PromotionalBanner />
        <Testimonials />
        <FAQ />
        <Footer />
      </main>
      <CartDrawer />
      <QuickViewModal />
    </div>
  );
}
