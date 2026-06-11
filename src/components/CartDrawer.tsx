import { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight } from "lucide-react";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);

  // Focus trap / escape key listener to close drawer
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isCartOpen, setCartOpen]);

  if (!isCartOpen) return null;

  // Compute subtotal metrics
  const subtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  // Trigger Checkout mock progression
  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => {
      setCheckingOut(false);
      setCheckoutSuccess(true);
      clearCart();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Drawer backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs transition-opacity duration-300 animate-fade-in"
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer body */}
      <div className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col justify-between z-10 animate-slide-left border-l border-slate-100">
        {/* Header content */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-950 font-headings">
              Your Cart
            </h2>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="p-2 rounded-full border border-slate-100 text-slate-400 hover:text-slate-900 hover:border-slate-800 transition-all cursor-pointer shadow-sm bg-white"
            aria-label="Close Cart"
          >
            <X size={15} />
          </button>
        </div>

        {/* Mock checkout success state */}
        {checkoutSuccess ? (
          <div className="p-8 grow flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center mb-6 text-teal-500 animate-bounce">
              <ShoppingBag size={28} />
            </div>
            <h3 className="text-xl font-bold font-headings text-slate-900 mb-2">
              Order Confirmed!
            </h3>
            <p className="text-xs font-sans text-slate-500 max-w-xs leading-relaxed mb-8">
              Your FlowCart order has been received and is being processed for
              dispatch. We’ll share your tracking details soon.
            </p>
            <button
              onClick={() => {
                setCheckoutSuccess(false);
                setCartOpen(false);
              }}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-950 hover:shadow-lg text-white font-sans font-bold text-xs uppercase tracking-wider rounded-full transition-all cursor-pointer"
            >
              Back to Collections
            </button>
          </div>
        ) : (
          <div className="grow flex flex-col overflow-y-auto">
            {cart.length === 0 ? (
              /* Empty cart view */
              <div className="grow flex flex-col items-center justify-center text-center p-8 select-none">
                <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 mb-4">
                  <ShoppingBag size={20} />
                </div>
                <h4 className="text-sm font-bold text-slate-800 font-headings mb-1">
                  Your cart is empty
                </h4>
                <p className="text-xs text-slate-400 font-sans max-w-xs">
                  Please add some items to your cart.
                </p>
              </div>
            ) : (
              /* Active items list */
              <div className="divide-y divide-slate-100 px-6">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="py-4.5 flex items-center space-x-4"
                  >
                    {/* Item Image */}
                    <div className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-xl overflow-hidden shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Meta Specifications */}
                    <div className="grow flex flex-col min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-slate-950 font-headings truncate pr-2">
                            {item.product.name}
                          </h4>
                          <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">
                            {item.product.category}
                          </span>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-slate-400 hover:text-rose-500 p-1 rounded-md transition-colors cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      {/* Quantity Selector & Price values */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-slate-200 rounded-full py-0.5 px-2 bg-slate-50 scale-90 -ml-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="w-6 text-center text-[11px] font-mono font-bold text-slate-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus size={10} />
                          </button>
                        </div>

                        <span className="text-xs font-mono font-bold text-slate-800">
                          Rs.{(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/*Conditional footer total and checkout  */}
        {cart.length > 0 && !checkoutSuccess && (
          <div className="p-6 border-t border-slate-100 bg-slate-50/50">
            <div className="flex items-center justify-between mb-4.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Total
              </span>
              <span className="text-xl font-mono font-bold text-slate-950">
                Rs.{subtotal.toFixed(2)}
              </span>
            </div>

            {/* Checkout now button */}
            <button
              onClick={handleCheckout}
              disabled={checkingOut}
              className={`w-full group flex items-center justify-center space-x-2 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white transition-all cursor-pointer shadow-lg active:scale-98 ${
                checkingOut
                  ? "bg-teal-500 animate-pulse shadow-teal-500/20"
                  : "bg-slate-900 hover:bg-slate-950 hover:shadow-xl shadow-slate-900/25"
              }`}
            >
              <span>
                {checkingOut ? "SECURELY CONNECTING..." : "CHECKOUT NOW"}
              </span>
              {!checkingOut && (
                <ArrowRight
                  size={14}
                  className="transform group-hover:translate-x-1 transition-transform"
                />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
