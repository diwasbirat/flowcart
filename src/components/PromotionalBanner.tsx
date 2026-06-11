import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Tag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function PromotionalBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        bannerRef.current,
        { opacity: 0, scale: 0.97 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top 85%',
          }
        }
      );
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToShop = () => {
    const el = document.getElementById('products-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        <div
          ref={bannerRef}
          className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-teal-100 via-indigo-50/60 to-teal-50/50 border border-teal-100/40 py-20 px-8 md:px-16 flex flex-col items-center justify-center text-center shadow-xl shadow-teal-500/5 opacity-0"
        >
          <div className="absolute top-0 left-12 w-64 h-64 bg-teal-300/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 right-12 w-80 h-80 bg-indigo-300/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Sale Tag Ribbon */}
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-teal-500/10 rounded-full text-teal-600 text-xs font-bold uppercase tracking-widest mb-6 border border-teal-500/10">
            <Tag size={12} className="animate-pulse" />
            <span>Summer Sale Selection</span>
          </div>

          {/* Main big display typography */}
          <h2 className="text-4xl md:text-6xl font-bold font-headings text-slate-900 tracking-widest uppercase mb-4 leading-none">
            Summer Sale
          </h2>

          <p className="text-slate-600 font-sans text-sm md:text-base max-w-lg mb-8 leading-relaxed">
            Up to <span className="font-bold text-teal-600">40% Off</span> the Summer Essentials Curation.
            Elevate your workspace and home with curated high-end pieces for a limited time.
          </p>

          {/* Action button */}
          <button
            onClick={handleScrollToShop}
            className="group px-8 py-3.5 bg-slate-900 hover:bg-slate-950 text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-xl hover:shadow-slate-900/15 transform active:scale-95 transition-all cursor-pointer border border-transparent hover:border-slate-800"
          >
            <span>Shop the Sale</span>
          </button>
        </div>

      </div>
    </section>
  );
}
