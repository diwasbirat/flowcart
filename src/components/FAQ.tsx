import { useState, useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiService } from '../services/api';
import gsap from 'gsap';
import { ChevronDown, HelpCircle, RefreshCw } from 'lucide-react';

export default function FAQ() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>('faq_1'); // default first FAQ open

  // Fetch FAQ from TanStack Query API
  const { data: faqs, isLoading, isError, refetch } = useQuery({
    queryKey: ['faqs'],
    queryFn: apiService.getFAQs,
  });

  // Stagger reveal FAQ list headers on scroll
  useEffect(() => {
    if (!faqs || faqs.length === 0) return;

    let ctx = gsap.context(() => {
      gsap.fromTo(
        '.faq-item',
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [faqs]);

  const toggleFaq = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section
      ref={containerRef}
      id="faq-section"
      className="py-24 bg-white border-b border-slate-100"
    >
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-lg mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-headings text-slate-900 tracking-tight">
            FAQ
          </h2>
          <p className="text-slate-500 font-sans text-sm mt-3 leading-relaxed">
            Find answers about our materials, shipping, and return policies.
          </p>
        </div>

        {/* Loading skeleton */}
        {isLoading && (
          <div className="space-y-4 max-w-3xl mx-auto">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-2">
                <div className="h-5 bg-slate-200 rounded w-2/3" />
                <div className="h-4 bg-slate-100 rounded w-5/6" />
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {isError && (
          <div className="flex flex-col items-center justify-center py-14 px-6 border border-dashed border-red-200 rounded-[20px] bg-red-50/25 max-w-md mx-auto">
            <HelpCircle className="text-red-400 mb-3" size={30} />
            <span className="text-sm font-bold text-slate-900 font-headings mb-1">Could not fetch FAQs</span>
            <p className="text-xs text-slate-500 text-center mb-4">
              We experienced trouble loading knowledge assets. Toggle refresh.
            </p>
            <button
              onClick={() => refetch()}
              className="px-4 py-2 bg-slate-900 text-white rounded-full text-xs font-semibold hover:bg-slate-950 flex items-center space-x-1 transition-colors cursor-pointer"
            >
              <RefreshCw size={12} />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Data accordion grid */}
        {!isLoading && !isError && faqs && (
          <div className="space-y-4 max-w-3xl mx-auto">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;

              return (
                <div
                  key={faq.id}
                  className="faq-item border border-slate-200/65 rounded-2xl overflow-hidden transition-all duration-300 bg-slate-50/40 relative shadow-none"
                >
                  {/* Accordion Trigger Header */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer transition-colors duration-200 hover:bg-slate-50/90 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm md:text-base font-bold text-slate-800 font-headings pr-4">
                      {faq.question}
                    </span>
                    <span
                      className={`p-1.5 rounded-full border border-slate-200 text-slate-500 transition-transform duration-300 ease-out shrink-0 bg-white shadow-sm ${
                        isOpen ? 'rotate-180 border-slate-800 text-slate-900' : 'rotate-0'
                      }`}
                    >
                      <ChevronDown size={14} />
                    </span>
                  </button>

                  {/* Accordion Collapsible Detail */}
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? 'max-h-56 opacity-100 border-t border-slate-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="p-5 md:p-6 bg-white font-sans text-xs md:text-sm text-slate-500 leading-relaxed">
                      {faq.answer}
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
