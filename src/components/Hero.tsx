import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleWordsRef = useRef<HTMLSpanElement[]>([]);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial GSAP setup for staggered loading sequences
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      // Stagger words for premium visual rhythm
      if (titleWordsRef.current.length > 0) {
        tl.fromTo(
          titleWordsRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.15 },
          "-=0.5",
        );
      }

      // Subtitle fade
      tl.fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.6",
      );

      // CTA buttons slide up
      tl.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.6",
      );

      // Scale up product image frame and ease inwards
      tl.fromTo(
        imageFrameRef.current,
        { scale: 1.12, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.4, ease: "power2.out" },
        "-=1.2",
      );

      // Floating loop effect for organic movement
      gsap.to(imageFrameRef.current, {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 4,
        ease: "power1.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleShopScroll = () => {
    const el = document.getElementById("products-section");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleExploreScroll = () => {
    const el = document.getElementById("categories-section");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="hero-section"
      className="relative min-h-screen pt-32 pb-20 flex items-center bg-slate-50 overflow-hidden"
    >
      {/* Soft natural radial backdrop gradients to construct depth */}
      <div className="absolute top-0 right-0 w-[55rem] h-[55rem] bg-teal-50/40 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-slate-100/50 rounded-full blur-[100px] -translate-x-1/4 translate-y-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* HERO CONTENT: Left on desktop, stacked on mobile */}
        <div className="col-span-1 lg:col-span-6 flex flex-col justify-center text-left">
          {/* Headline stagger reveal */}
          <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold font-headings text-slate-950 tracking-tight leading-[1.1] mb-6">
            <span
              ref={(el) => {
                if (el) titleWordsRef.current[0] = el;
              }}
              className="inline-block mr-3"
            >
              Everything You
            </span>
            <span
              ref={(el) => {
                if (el) titleWordsRef.current[1] = el;
              }}
              className="inline-block mr-3 text-slate-800"
            >
              Need-
            </span>
            <span
              ref={(el) => {
                if (el) titleWordsRef.current[2] = el;
              }}
              className="inline-block italic bg-linear-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent font-medium"
            >
              FlowCart.
            </span>
          </h1>

          {/* Subheadline description font */}
          <p
            ref={subtitleRef}
            className="text-base md:text-lg text-slate-500 leading-relaxed font-sans max-w-lg mb-10"
          >
            A modern e-commerce experience designed for your lifestyle. Discover
            products that fit your everyday needs, taste, and rhythm. Shop
            smarter with a seamless, effortless flow from discovery to delivery.
          </p>

          {/* Primary & Secondary Call to Actions */}
          <div
            ref={ctaRef}
            className="flex flex-col sm:flex-row items-center py-2 space-y-4 sm:space-y-0 sm:space-x-4 self-start w-full sm:w-auto"
          >
            <button
              onClick={handleShopScroll}
              className="group flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-950 text-white font-sans font-medium text-sm rounded-full shadow-lg shadow-slate-950/20 hover:shadow-xl hover:shadow-slate-950/20 active:scale-98 transition-all duration-300 cursor-pointer"
            >
              <span>Shop Collection</span>
              <ArrowRight
                size={16}
                className="transform group-hover:translate-x-1.5 transition-transform duration-300"
              />
            </button>

            <button
              onClick={handleExploreScroll}
              className="flex items-center justify-center w-full sm:w-auto px-8 py-4 border border-slate-200 hover:border-slate-800 bg-transparent text-slate-800 hover:text-slate-950 font-sans font-medium text-sm rounded-full transition-all duration-300 active:scale-98 cursor-pointer"
            >
              <span>Explore Products</span>
            </button>
          </div>
          {/* Trust bar */}
          <div
            className="flex items-center gap-5 py-7"
            style={{ borderTop: "1px solid #E8E4DC" }}
          >
            {/* Stars */}
            <div className="flex items-center gap-1.5">
              <span className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill="#1A7A6E" stroke="none" />
                ))}
              </span>
              <span
                className="text-xs font-medium"
                style={{
                  color: "#6B6860",
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                4.9 · 2,400+ reviews
              </span>
            </div>
            <span
              style={{
                width: 1,
                height: 16,
                background: "#D4CFC7",
                display: "inline-block",
              }}
            />
            <span
              className="text-xs"
              style={{ color: "#6B6860", fontFamily: "system-ui, sans-serif" }}
            >
              Free shipping over Rs.5000
            </span>
          </div>
        </div>

        {/* Hero product imagery: Right on desktop, floating visual display */}
        <div className="col-span-1 lg:col-span-6 flex justify-center lg:justify-end items-center">
          <div
            ref={imageFrameRef}
            className="relative w-full max-w-md lg:max-w-xl aspect-4/3 sm:aspect-square md:aspect-4/3  rounded-[24px] overflow-hidden shadow-2xl shadow-slate-950/10 group bg-slate-200"
          >
            {/* Featured image */}
            <img
              src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=800"
              alt="Lounge Boucle Chair"
              className="w-full h-full object-cover transform object-top"
              loading="eager"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent pointer-events-none" />

            {/* Float visual card detail element */}
            <div className="absolute bottom-6 left-6 right-6 p-4 md:p-5 bg-white/70 backdrop-blur-md rounded-2xl border border-white/50 flex items-center justify-between shadow-xl">
              <div>
                <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 mb-0.5">
                  Featured Showcase
                </p>
                <h4 className="text-sm font-bold text-slate-900 font-headings">
                  The Lounge Boucle Chair
                </h4>
              </div>
              <span className="text-xs font-mono font-bold text-teal-600 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-100">
                Rs.12400
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
