import { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  Landmark,
  Store,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { cart, wishlist, setCartOpen } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  // Track scroll depth to alter backdrop styling dynamically
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => {
            window.location.href = "/";
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center  text-2xl font-bold font-headings tracking-tight text-slate-900 group cursor-pointer"
        >
          <span>Flow</span>
          <span className="text-teal-500 transition-colors duration-300 group-hover:text-teal-600">
            Cart
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center space-x-8 font-sans text-sm font-medium">
          <button
            onClick={() => {
              setTimeout(() => {
                const el = document.getElementById("products-section");
                el?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className={`transition-colors text-slate-600 hover:text-slate-900 cursor-pointer`}
          >
            Products
          </button>
          <button
            onClick={() => {
              setTimeout(() => {
                const el = document.getElementById("categories-section");
                el?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            Categories
          </button>
          <button
            onClick={() => {
              setTimeout(() => {
                const el = document.getElementById("testimonials-section");
                el?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            Testimonials
          </button>

          {/*  dashboard  */}
          <button
            onClick={() => router.push("/dashboard")}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-all duration-300 ${"bg-teal-500 border-teal-500 text-white shadow-sm shadow-teal-500/20"}`}
          >
            <Landmark size={13} />
            <span>Dashboard</span>
          </button>
        </div>

        {/* NAVIGATION ACTIONS */}
        <div className="flex items-center space-x-4 md:space-x-5">
          {/* Dynamic Expandable Search Box */}
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Search essentials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`bg-slate-50 border border-slate-200 rounded-full text-xs py-1.5 pl-4 pr-8 focus:outline-none focus:border-teal-500 transition-all duration-300 ${
                searchOpen
                  ? "w-44 opacity-100"
                  : "w-0 opacity-0 pointer-events-none"
              }`}
            />
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
              aria-label="Search essentials"
            >
              <Search size={19} />
            </button>
          </div>

          {/* Wishlist Link */}
          <button
            className="p-1.5 text-slate-700 hover:text-rose-500 hover:bg-slate-100 rounded-full transition-colors cursor-pointer relative"
            aria-label="View Wishlist"
          >
            <Heart size={19} />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white font-mono text-[9px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Drawer Toggle */}
          <button
            onClick={() => setCartOpen(true)}
            className="p-1.5 text-slate-700 hover:text-teal-600 hover:bg-slate-100 rounded-full transition-colors cursor-pointer relative"
            aria-label="Open your Cart Selection"
          >
            <ShoppingBag size={19} />
            {totalCartItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-teal-500 text-white font-mono text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {totalCartItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 border-b border-slate-100 shadow-md py-6 px-6 space-y-4 flex flex-col font-medium font-sans text-sm animate-fade-in animate-slide-down">
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              setTimeout(() => {
                document
                  .getElementById("products-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="text-left text-slate-700 hover:text-slate-950 py-1 border-b border-slate-50"
          >
            Products
          </button>

          <button
            onClick={() => {
              setIsMobileMenuOpen(false);

              setTimeout(() => {
                document
                  .getElementById("testimonials-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="text-left text-slate-700 hover:text-slate-950 py-1 border-b border-slate-50"
          >
            Testimonial
          </button>
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);

              setTimeout(() => {
                document
                  .getElementById("faq-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="text-left text-slate-700 hover:text-slate-950 py-1"
          >
            FAQ
          </button>
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);

              setTimeout(() => {
                document
                  .getElementById("categories-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="text-left text-slate-700 hover:text-slate-950 py-1 border-b border-slate-50"
          >
            Categories
          </button>

          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              router.push("/dashboard");
            }}
            className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl border font-bold text-xs bg-slate-50 text-slate-800 hover:bg-slate-100 transition-all text-center"
          >
            <Landmark size={14} />
            <span>Dashboard</span>
          </button>
        </div>
      )}
    </nav>
  );
}
