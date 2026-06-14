export default function Footer() {
  return (
    <footer className="bg-[#040d1a] pt-20 pb-10 px-4 sm:px-6 border-t border-[#c9a84c]/10 text-gray-400 text-xs font-light">
      <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-16">
        
        <div>
          <div className="flex items-center gap-3 mb-6 select-none">
            <div className="flex h-8 w-8 items-center justify-center rounded font-extrabold bg-[#c9a84c] text-[#040d1a] text-lg">
              S
            </div>
            <div>
              <h2 className="text-xs font-bold tracking-widest text-white leading-tight font-sans">
                SHIPYARD EXCELLENCE
              </h2>
              <p className="text-[8px] tracking-[0.2em] text-[#c9a84c] font-bold">ACADEMY</p>
            </div>
          </div>
          <p className="leading-relaxed text-gray-400 font-light max-w-xs">
            India's premier shipyard training academy preparing skilled professionals for high-demand global maritime industries.
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold tracking-widest uppercase mb-6 text-[10px] font-sans">Quick Links</h3>
          <ul className="space-y-3 font-medium">
            <li><a href="#about" className="hover:text-[#c9a84c] transition-colors">About</a></li>
            <li><a href="#training" className="hover:text-[#c9a84c] transition-colors">Training</a></li>
            <li><a href="#consultancy" className="hover:text-[#c9a84c] transition-colors">Consultancy</a></li>
            <li><a href="#contact" className="hover:text-[#c9a84c] transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold tracking-widest uppercase mb-6 text-[10px] font-sans">Departments</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-white transition-colors cursor-pointer">Mechanical Training</li>
            <li className="hover:text-white transition-colors cursor-pointer">Steel Fabrication</li>
            <li className="hover:text-white transition-colors cursor-pointer">Supporting Trades</li>
            <li className="hover:text-white transition-colors cursor-pointer">Workforce Audit</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold tracking-widest uppercase mb-6 text-[10px] font-sans">Contact</h3>
          <ul className="space-y-3 text-gray-400">
            <li>+91 6374510399</li>
            <li>+91 7598769352</li>
            <li className="break-all">mohan@shipyardexcellenceacademy.com</li>
          </ul>
        </div>
      </div>
      
      <div className="mx-auto max-w-7xl pt-8 border-t border-white/5 text-center text-[10px] flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-500">
        <p>© 2026 Shipyard Excellence Academy. All rights reserved.</p>
        <p className="text-[#c9a84c] font-bold tracking-widest uppercase flex items-center gap-1.5 font-sans">
          <span>⚓</span> Crafted for Maritime Excellence
        </p>
      </div>
    </footer>
  );
}