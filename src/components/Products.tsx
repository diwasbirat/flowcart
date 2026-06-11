 

import { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiService } from '../services/api';
import { useStore } from '../store/useStore';
import { Product } from '../types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Eye, ShoppingCart, Check, RefreshCw, AlertTriangle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Products() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Zustand store helpers
  const { wishlist, toggleWishlist, addToCart, openQuickView } = useStore();
  
  // Local state hook to handle temporary "Added ✓" feedback per product ID
  const [addingId, setAddingId] = useState<string | null>(null);

  // Fetch product items dynamically from TanStack Query
  const { data: products, isLoading, isError, refetch } = useQuery({
    queryKey: ['products'],
    queryFn: apiService.getProducts,
  });

  // Stagger reveal cards on scroll using GSAP
  useEffect(() => {
    if (!products || products.length === 0) return;

    let ctx = gsap.context(() => {
      gsap.fromTo(
        '.product-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [products]);

  // Handle addition to cart with a clean 1.2s ticking visual confirmation
  const handleAddToCart = (product: Product) => {
    setAddingId(product.id);
    addToCart(product, 1);
    
    setTimeout(() => {
      setAddingId(null);
    }, 1200);
  };

  return (
    <section
      ref={containerRef}
      id="products-section"
      className="py-24 bg-slate-50/50 border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-16">

          <h2 className="text-3xl md:text-5xl font-bold font-headings text-slate-900 tracking-tight">
            Featured Products
          </h2>
          <p className="text-slate-500 font-sans text-sm mt-3 leading-relaxed">
           Carefully made with attention to detail. Our collection combines comfort, quality design, and a clean modern look.
          </p>
        </div>

        {/* LOADING STATE SKELETON */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex flex-col space-y-4 animate-pulse bg-white p-4 rounded-[20px] shadow-sm border border-slate-100">
                <div className="aspect-square bg-slate-100 rounded-[12px] w-full" />
                <div className="space-y-2">
                  <div className="h-4 bg-slate-100 rounded-[8px] w-3/4" />
                  <div className="h-3 bg-slate-100 rounded-[8px] w-1/2" />
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div className="h-5 bg-slate-100 rounded-[8px] w-1/4" />
                  <div className="h-8 bg-slate-200 rounded-full w-10" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ERROR STATE */}
        {isError && (
          <div className="flex flex-col items-center justify-center py-20 px-6 border border-dashed border-red-200 rounded-[24px] bg-red-50/25 max-w-lg mx-auto">
            <AlertTriangle className="text-red-400 mb-4" size={36} />
            <h4 className="text-base font-bold text-slate-900 font-headings mb-1">Could not load catalog items</h4>
            <p className="text-xs text-slate-500 text-center max-w-sm mb-6">
              Our products service met a networking hitch. Clear your local request cache and reattempt query.
            </p>
            <button
              onClick={() => refetch()}
              className="px-6 py-3 bg-slate-900 text-white rounded-full text-xs font-semibold hover:bg-slate-950 flex items-center space-x-2 transition-transform active:scale-95 cursor-pointer"
            >
              <RefreshCw size={14} />
              <span>Retry Fetching</span>
            </button>
          </div>
        )}

        {/* DATA GRID */}
        {!isLoading && !isError && products && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {products.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              const isAdding = addingId === product.id;

              return (
                <div
                  key={product.id}
                  className="product-card group bg-white border border-slate-100 rounded-[20px] shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between overflow-hidden relative"
                >
                  
                  {/* Image wrapper frame */}
                  <div className="relative aspect-square overflow-hidden bg-slate-50 border-b border-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-550 ease-out"
                      loading="lazy"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-slate-900/10 transition-colors duration-300" />

                    {/* Wishlist Heart Toggle Button (bounces slightly on state changes) */}
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className={`absolute top-4 right-4 p-2.5 rounded-full shadow-md border backdrop-blur-md transition-all duration-300 z-10 cursor-pointer active:scale-90 ${
                        isWishlisted
                          ? 'bg-rose-50 border-rose-200 text-rose-500 hover:bg-rose-100'
                          : 'bg-white/85 border-slate-200/50 text-slate-600 hover:text-rose-500 hover:bg-white'
                      }`}
                      aria-label="Toggle Wishlist"
                    >
                      <Heart
                        size={16}
                        fill={isWishlisted ? 'currentColor' : 'transparent'}
                        className={`transition-transform ${isWishlisted ? 'scale-110 animate-bounce-short' : 'scale-100'}`}
                      />
                    </button>

                    {/* Hover reveal button: Quick View slider */}
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={() => openQuickView(product)}
                        className="flex items-center space-x-1.5 px-4.5 py-2.5 bg-white text-slate-900 rounded-full text-xs font-semibold shadow-lg hover:shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 cursor-pointer hover:bg-slate-50"
                      >
                        <Eye size={14} />
                        <span>Quick View</span>
                      </button>
                    </div>
                  </div>

                  {/* Body textual specifications */}
                  <div className="p-5 grow flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-sans mb-1 block">
                        {product.category}
                      </span>
                      <h3 className="text-base font-bold text-slate-800 font-headings mb-1 line-clamp-1 group-hover:text-teal-600 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                      <span className="text-base font-mono font-bold text-slate-900">
                        Rs.{product.price.toFixed(2)}
                      </span>

                      {/* Add dynamically responding checkout button */}
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={isAdding}
                        className={`flex items-center space-x-1.5 py-2 px-4 rounded-full text-xs font-semibold transition-all duration-300 shadow-sm md:shadow-none hover:shadow active:scale-95 cursor-pointer ${
                          isAdding
                            ? 'bg-teal-500 text-white border-teal-500 animate-pulse'
                            : 'bg-slate-100 hover:bg-slate-900 border border-transparent hover:border-slate-900 text-slate-800 hover:text-white'
                        }`}
                      >
                        {isAdding ? (
                          <>
                            <Check size={14} strokeWidth={3} className="text-teal-100" />
                            <span>Added ✓</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart size={14} />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
