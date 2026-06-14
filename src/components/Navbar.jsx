import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Training", href: "#training" },
    { name: "Consultancy", href: "#consultancy" },
    { name: "Gallery", href: "#gallery" },
    { name: "Enquire", href: "#enquire" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-[#040d1a]/90 backdrop-blur-md border-b border-[#c9a84c]/10 px-4 sm:px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        
        {/* Exact Visual Logo Layout */}
        <div className="flex items-center gap-2.5 sm:gap-3 select-none">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded font-extrabold bg-[#c9a84c] text-[#040d1a] text-lg sm:text-xl">
            S
          </div>
          <div>
            <h1 className="text-xs sm:text-sm font-bold tracking-widest text-white leading-tight font-sans">
              SHIPYARD EXCELLENCE
            </h1>
            <p className="text-[9px] sm:text-[10px] tracking-[0.2em] text-[#c9a84c] font-bold">ACADEMY</p>
          </div>
        </div>

        {/* Desktop Links View */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-semibold uppercase tracking-wider text-gray-300">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-[#c9a84c] transition-colors duration-200">
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Call to Action Form Scroll Action */}
        <a href="#enquire" className="hidden md:block rounded-full bg-[#c9a84c] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#040d1a] shadow-[0_0_15px_rgba(201,168,76,0.2)] transition-all hover:scale-105">
          Enroll Now
        </a>

        {/* Mobile Hamburger Navigation Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-white hover:text-[#c9a84c] transition-colors focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Pop-Down Dynamic Navigation Panel Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 bg-[#040d1a] border-b border-[#c9a84c]/10 px-6 py-6 flex flex-col gap-4 md:hidden shadow-2xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-gray-300 hover:text-[#c9a84c] transition-colors py-1.5 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#enquire"
              onClick={() => setIsOpen(false)}
              className="w-full mt-2 rounded-lg bg-[#c9a84c] py-3.5 text-xs font-bold uppercase tracking-wider text-[#040d1a] text-center block"
            >
              Enroll Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}