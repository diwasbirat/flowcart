import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiService } from "../services/api";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Fetch reviews dynamically using TanStack Query
  const { data: testimonials, isLoading } = useQuery({
    queryKey: ["testimonials"],
    queryFn: apiService.getTestimonials,
  });

  // Perform GSAP scroll reveals on mount
  useEffect(() => {
    if (!testimonials || testimonials.length === 0) return;

    let ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonial-heading",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
          },
        },
      );
      gsap.fromTo(
        ".testimonial-card",
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [testimonials]);

  if (isLoading || !testimonials) {
    return (
      <div className="py-24 bg-slate-50 border-b border-slate-100 flex items-center justify-center">
        <div className="animate-pulse space-y-4 w-full max-w-7xl px-8">
          <div className="h-6 bg-slate-200 rounded w-1/4" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-44 bg-slate-200 rounded-2xl" />
            <div className="h-44 bg-slate-200 rounded-2xl" />
            <div className="h-44 bg-slate-200 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      ref={containerRef}
      id="testimonials-section"
      className="py-24 bg-slate-50/50 border-b border-slate-100 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="testimonial-heading flex items-end justify-between mb-16 opacity-0">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-headings text-slate-900 tracking-tight">
              Testimonials
            </h2>
            <p className="text-slate-500 mt-2">What our clients say about us</p>
          </div>
        </div>

        {/* Swiper Carousel */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="testimonial-swiper"
          >
            {testimonials.map((t, idx) => (
              <SwiperSlide key={t.id}>
                <div
                  className={`testimonial-card h-full p-8 bg-white border border-slate-100 rounded-[20px] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between relative group opacity-0`}
                >
                  {/* Decorative absolute Quote overlay */}
                  <Quote
                    size={44}
                    className="absolute top-6 right-8 text-slate-50 group-hover:text-teal-50/50 transition-colors pointer-events-none z-0"
                  />

                  <div className="relative z-10 mb-8">
                    {/* Rating checklist */}
                    <div className="flex items-center text-teal-500 mb-5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < t.rating ? "currentColor" : "none"}
                          className="mr-0.5"
                          stroke={i < t.rating ? "none" : "currentColor"}
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>

                    {/* Review quotation body */}
                    <p className="text-slate-600 text-sm leading-relaxed font-sans font-medium">
                      "{t.review}"
                    </p>
                  </div>

                  {/* Avatar meta details */}
                  <div className="flex items-center space-x-3.5 border-t border-slate-50 pt-5 mt-auto relative z-10">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-xs font-bold text-white uppercase tracking-wider shadow-sm">
                      {t.avatar || t.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 font-headings">
                        {t.name}
                      </h4>
                      <p className="text-xs text-slate-400 font-sans mt-0.5">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button
            className="swiper-button-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-6 z-10 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md hover:border-slate-800 text-slate-600 hover:text-slate-900 transition-all active:scale-90 cursor-pointer flex items-center justify-center"
            aria-label="Previous testimonial"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            className="swiper-button-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-6 z-10 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md hover:border-slate-800 text-slate-600 hover:text-slate-900 transition-all active:scale-90 cursor-pointer flex items-center justify-center"
            aria-label="Next testimonial"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Custom Styles for Swiper */}
        <style jsx>{`
          :global(.testimonial-swiper) {
            padding-bottom: 3rem;
          }

          :global(.testimonial-swiper .swiper-pagination) {
            bottom: 0;
          }

          :global(.testimonial-swiper .swiper-pagination-bullet) {
            background: #cbd5e1;
            opacity: 1;
            transition: all 0.3s ease;
          }

          :global(.testimonial-swiper .swiper-pagination-bullet-active) {
            background: #14b8a6;
            width: 1.5rem;
            border-radius: 0.5rem;
          }

          :global(.testimonial-swiper .swiper-button-prev),
          :global(.testimonial-swiper .swiper-button-next) {
            display: none;
          }

          @media (min-width: 768px) {
            :global(.testimonial-swiper .swiper-button-prev),
            :global(.testimonial-swiper .swiper-button-next) {
              display: flex;
            }
          }
        `}</style>
      </div>
    </section>
  );
}
