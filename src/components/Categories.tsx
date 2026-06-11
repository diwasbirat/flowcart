import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiService } from "../services/api";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LayoutGrid, RefreshCw } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Categories() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Fetch categories dynamically using TanStack Query
  const {
    data: categories,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: apiService.getCategories,
  });

  // Perform GSAP scroll-reveal or entry staggers once loaded
  useEffect(() => {
    if (!categories || categories.length === 0) return;

    let ctx = gsap.context(() => {
      gsap.fromTo(
        ".category-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [categories]);

  return (
    <section
      ref={containerRef}
      id="categories-section"
      className="py-24 bg-white border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headings text-slate-900 tracking-tight">
              Shop by Category
            </h2>
            <p className="text-slate-500 font-sans text-sm mt-2 max-w-md">
              Explore our premium modern essentials for everyday living.
            </p>
          </div>
          <button
            onClick={() => {}}
            className="group inline-flex items-center space-x-2 text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors mt-4 md:mt-0 cursor-pointer"
          >
            <span>View all Categories</span>
            <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
              →
            </span>
          </button>
        </div>

        {/* LOADING STATE - Skeleton loaders */}
        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex flex-col space-y-3 animate-pulse">
                <div className="aspect-3/4 bg-slate-100 rounded-[16px] w-full" />
                <div className="h-4 bg-slate-100 rounded-[8px] w-5/6" />
                <div className="h-3 bg-slate-100 rounded-[8px] w-1/3" />
              </div>
            ))}
          </div>
        )}

        {/* ERROR STATE */}
        {isError && (
          <div className="flex flex-col items-center justify-center py-16 px-4 border border-dashed border-red-200 rounded-[20px] bg-red-50/20 max-w-lg mx-auto">
            <LayoutGrid className="text-red-400 mb-3" size={32} />
            <h4 className="text-sm font-bold text-slate-900 font-headings mb-1">
              Failed to request categories
            </h4>
            <p className="text-xs text-slate-500 text-center max-w-xs mb-4">
              Our servers encountered a connection issue fetching catalog
              headers. Please refresh.
            </p>
            <button
              onClick={() => refetch()}
              className="px-4 py-2 bg-slate-900 text-white rounded-full text-xs font-medium hover:bg-slate-950 flex items-center space-x-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw size={12} />
              <span>Retry Request</span>
            </button>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && categories?.length === 0 && (
          <div className="text-center py-16 border rounded-[16px]">
            <p className="text-slate-500 text-sm">
              No collections available at this time.
            </p>
          </div>
        )}

        {/* Data grid */}
        {!isLoading && !isError && categories && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 md:gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                onClick={() => {
                  const el = document.getElementById("products-section");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="category-card group relative aspect-3/4 rounded-[16px] overflow-hidden bg-slate-100 shadow-sm hover:shadow-md cursor-pointer transition-all duration-500 ease-out"
              >
                {/* Category Image - scale zooming on hover */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Dark transparent overlay showing card info on top */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Text Content */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-col justify-end">
                  <h3 className="text-sm font-bold text-white font-headings tracking-tight">
                    {category.name}
                  </h3>
                  <p className="text-[10px] text-teal-300/90 font-medium font-sans mt-0.5">
                    {category.count} Collections
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
