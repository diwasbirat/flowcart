import React, { useState } from 'react';
import {  ArrowRight, Instagram, ArrowUp, Facebook } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-100 border-t border-slate-200 py-16 text-slate-600 font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-12 border-b border-slate-200">
          
          {/* Brand Info */}
          <div className="md:col-span-4 flex flex-col space-y-4">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xl font-bold font-headings text-slate-900 tracking-tight text-left cursor-pointer"
            >
              <span>Flow</span>
              <span className="text-teal-500">Cart</span>
            </button>
            <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
              A modern e-commerce experience designed for your lifestyle. Discover products that fit your everyday needs, taste, and rhythm. Shop smarter with a seamless, effortless flow from discovery to delivery.
            </p>
            {/* Social Icons list */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:border-slate-800 transition-colors"
                aria-label="Instagram Link"
              >
                <Instagram size={13} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:border-slate-800 transition-colors"
                aria-label="Facebook Link"
              >
                <Facebook size={13} />
              </a>
            </div>
          </div>

          {/* collections */}
          <div className="md:col-span-2">
            <h5 className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-4">Collections</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                 href="#"
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  New Arrivals
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Best Sellers
                </a>
              </li>
              <li>
                <a
                  href="#"                 
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Limited Editions
                </a>
              </li>
            </ul>
          </div>

          {/* about */}
          <div className="md:col-span-2">
            <h5 className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-4">About</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="#"
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Journal
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* newsletter */}
          <div className="md:col-span-4 flex flex-col space-y-3">
            <h5 className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Newsletter</h5>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Join the curation for exclusive access, seasonal previews, and carbon-neutral workshop releases.
            </p>
            
            <form onSubmit={handleSubmit} className="relative flex items-center max-w-md">
              <input
                type="email"
                placeholder={subscribed ? "Thank you for subscribing!" : "Email Address"}
                disabled={subscribed}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full bg-white border border-slate-200 rounded-lg text-xs py-2.5 pl-3.5 pr-10 focus:outline-none focus:border-slate-800 transition-colors font-medium ${
                  subscribed ? 'text-teal-600 bg-teal-50/10 border-teal-100 placeholder-teal-600' : ''
                }`}
              />
              <button
                type="submit"
                disabled={subscribed}
                className="absolute right-1.5 p-1.5 rounded-md bg-slate-950 hover:bg-slate-850 text-white transition-colors cursor-pointer disabled:bg-teal-500"
                aria-label="Subscribe email letter"
              >
                <ArrowRight size={12} />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom copyright details and Scroll to top clicker */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-400">
          <div>
            <span>© 2026 FlowCart All rights reserved.</span>
          </div>

          <div className="flex items-center space-x-6 mt-4 sm:mt-0 font-medium">
            <a href="#" className="hover:text-slate-700 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-700 transition-colors">Terms</a>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1 hover:text-slate-950 transition-colors cursor-pointer font-bold"
            >
              <span>Scroll Top</span>
              <ArrowUp size={10} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
