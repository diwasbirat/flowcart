import { useState, useEffect, useRef } from "react";
import { useStore } from "../store/useStore";
import gsap from "gsap";
import { X, Heart, Star, ShoppingBag, Plus, Minus, Check } from "lucide-react";

export default function QuickViewModal() {
  const {
    selectedProduct,
    isQuickViewOpen,
    closeQuickView,
    addToCart,
    wishlist,
    toggleWishlist,
  } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [active, setActive] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const backdropRef = useRef<HTMLDivElement>(null);
  const modalBoxRef = useRef<HTMLDivElement>(null);

  // Sync visible states and trigger GSAP Scale In
  useEffect(() => {
    if (isQuickViewOpen) {
      setActive(true);
      setQuantity(1); // Reset selected quantity to 1

      // Use small timeout to guarantee DOM mounting before running
      const timer = setTimeout(() => {
        const ctx = gsap.context(() => {
          gsap.fromTo(
            backdropRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.35, ease: "power2.out" },
          );
          gsap.fromTo(
            modalBoxRef.current,
            { scale: 0.95, y: 15, opacity: 0 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: "back.out(1.2)",
            },
          );
        });
        return () => ctx.revert();
      }, 30);

      return () => clearTimeout(timer);
    } else {
      setActive(false);
    }
  }, [isQuickViewOpen]);

  if (!isQuickViewOpen || !selectedProduct) return null;

  // Custom polished close function executing GSAP Exit animation first
  const handleClose = () => {
    gsap.to(modalBoxRef.current, {
      scale: 0.94,
      y: 10,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    });
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        closeQuickView();
      },
    });
  };

  const isWishlisted = wishlist.includes(selectedProduct.id);

  const adjustQty = (amount: number) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  };

  const handleCartSubmit = () => {
    setIsAdding(true);
    addToCart(selectedProduct, quantity);
    setTimeout(() => {
      setIsAdding(false);
      handleClose(); // Close modal on complete
    }, 1200);
  };

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 md:p-6 opacity-0"
      onClick={handleClose}
    >
      {/* Scrollable Container Box for Desktop/Mobile responsive margins */}
      <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div
          ref={modalBoxRef}
          className="relative  bg-white w-full max-w-4xl max-h-[92vh] md:max-h-[85vh] rounded-[24px] shadow-2xl p-6 md:p-8 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 opacity-0"
          onClick={(e) => e.stopPropagation()} // Stop closing on inner click
        >
          {/* Close circle button absolute corner */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 rounded-full border border-slate-100 hover:border-slate-800 text-slate-400 hover:text-slate-900 bg-white shadow-sm hover:shadow transition-all cursor-pointer z-20"
            aria-label="Close modal dialog"
          >
            <X size={15} />
          </button>

          {/* Left side: Image  */}
          <div className="md:col-span-6 flex items-center justify-center bg-slate-50 border border-slate-100 rounded-[18px] overflow-hidden aspect-square w-full relative">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-slate-800 border border-slate-100 shadow-sm">
                {selectedProduct.category}
              </span>
            </div>
          </div>

          {/* Right section */}
          <div className="md:col-span-6 flex flex-col justify-between text-left">
            <div>
              {/* Breadcrumb / Rating stars */}
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400 mb-1">
                <span>Catalog</span>
                <span>/</span>
                <span>{selectedProduct.category}</span>
              </div>

              <h1 className="text-2xl md:text-3xl font-bold font-headings text-slate-900 tracking-tight mb-2">
                {selectedProduct.name}
              </h1>

              {/* Rating Stars list count */}
              <div className="flex items-center space-x-1.5 mb-5 select-none">
                <div className="flex items-center text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      fill={
                        i < Math.floor(selectedProduct.rating)
                          ? "currentColor"
                          : "transparent"
                      }
                    />
                  ))}
                </div>
                <span className="text-xs font-mono font-semibold text-slate-700">
                  {selectedProduct.rating}
                </span>
                <span className="text-slate-200">|</span>
                <span className="text-xs text-slate-400 font-medium">
                  {selectedProduct.reviewsCount} customer reviews
                </span>
              </div>

              {/* Price section */}
              <div className="text-2xl font-mono font-bold text-slate-900 mb-6">
                Rs.{selectedProduct.price.toFixed(2)}
              </div>

              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed mb-6 font-sans">
                {selectedProduct.description}
              </p>

              {/*  Bullet checklist  */}
              <div className="space-y-2 mb-6">
                <h5 className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">
                  Product Features
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-600 font-sans pl-1">
                  {selectedProduct.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-teal-500 mt-0.5">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Grid layout stats */}
              <div className="grid grid-cols-2 gap-3.5 border-t border-slate-100 pt-4.5 mb-6">
                {Object.entries(selectedProduct.specs)
                  .slice(0, 4)
                  .map(([key, value]) => (
                    <div key={key}>
                      <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">
                        {key}
                      </p>
                      <p className="text-xs text-slate-700 font-medium">
                        {value}
                      </p>
                    </div>
                  ))}
              </div>
            </div>

            {/* Actions */}
            <div className="border-t border-slate-100 pt-6 space-y-4">
              {/* Form adjusting quantity */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">
                  Quantity
                </span>

                <div className="flex items-center border border-slate-200 rounded-full py-1 px-3 bg-slate-50 select-none">
                  <button
                    type="button"
                    onClick={() => adjustQty(-1)}
                    className="p-1 text-slate-500 hover:text-slate-900 active:scale-90 transition-transform cursor-pointer"
                    disabled={quantity <= 1}
                  >
                    <Minus size={12} strokeWidth={2.5} />
                  </button>
                  <span className="w-8 text-center text-xs font-mono font-bold text-slate-800">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustQty(1)}
                    className="p-1 text-slate-500 hover:text-slate-900 active:scale-90 transition-transform cursor-pointer"
                  >
                    <Plus size={12} strokeWidth={2.5} />
                  </button>
                </div>
              </div>

              {/* Primary Action Buttons */}
              <div className="grid grid-cols-12 gap-3">
                {/* Add To Cart Form */}
                <button
                  onClick={handleCartSubmit}
                  disabled={isAdding}
                  className={`col-span-9 flex items-center justify-center space-x-2 py-3.5 rounded-full text-xs font-semibold text-white tracking-wide transition-all cursor-pointer ${
                    isAdding
                      ? "bg-teal-500 animate-pulse shadow-md shadow-teal-500/20"
                      : "bg-slate-900 hover:bg-slate-950 shadow-md shadow-slate-950/25"
                  }`}
                >
                  {isAdding ? (
                    <>
                      <Check size={14} className="text-teal-50" />
                      <span>Added ✓</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={14} />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                {/* Wishlist Toggle overlay icon */}
                <button
                  onClick={() => toggleWishlist(selectedProduct.id)}
                  className={`col-span-3 flex items-center justify-center border rounded-full transition-all cursor-pointer active:scale-90 ${
                    isWishlisted
                      ? "bg-rose-50 border-rose-200 text-rose-500"
                      : "bg-white border-slate-200 text-slate-500 hover:text-rose-500 hover:border-rose-200"
                  }`}
                  aria-label="Wishlist Select Toggle"
                >
                  <Heart
                    size={16}
                    fill={isWishlisted ? "currentColor" : "transparent"}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
