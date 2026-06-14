import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-[#040d1a] pt-32 pb-24 px-4 sm:px-6 max-w-7xl mx-auto w-full" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        
        {/* Left Side: Photo Frame Container Layer with Sticker Overlay */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative rounded-xl overflow-hidden border border-[#c9a84c]/10 bg-[#0a1628] h-64 sm:h-85 lg:h-[480px] shadow-2xl"
        >
          <img 
            src="/public/about.jpg" 
            alt="Shipyard Industrial Facility" 
            className="w-full h-full object-cover opacity-75 mix-blend-luminosity filter brightness-95"
          />
          {/* Absolute Fixed Year Badge Overlay */}
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-[#040d1a]/95 backdrop-blur-md border border-[#c9a84c]/20 rounded-lg px-5 py-3 sm:px-6 sm:py-4 shadow-xl">
            <p className="text-[9px] tracking-[0.2em] text-[#c9a84c] uppercase font-black">ESTABLISHED</p>
            <h4 className="text-xl sm:text-2xl font-black text-white tracking-wider mt-0.5 font-sans">2024</h4>
          </div>
        </motion.div>

        {/* Right Side: High-End Typographic Messaging Panel */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col justify-center"
        >
          <p className="text-[10px] font-bold tracking-[0.25em] text-gray-400 uppercase mb-3">WHO WE ARE</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase mb-6 leading-tight font-sans">
            BUILDING <span className="text-[#c9a84c]">COMPETENT</span> <br />
            MARITIME PROFESSIONALS
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-8 font-light max-w-xl">
            Shipyard Excellence Academy is dedicated to training India's youth with the specialized skills needed in modern shipyards. Our curriculum blends rigorous theory with intensive, hands-on work in real-world maritime environments.
          </p>

          {/* Interactive Feature Stack Panels */}
          <div className="space-y-4 max-w-lg">
            {[
              { title: "FOCUSED TRAINING", desc: "Specialized curriculum engineered to replicate live shipyard processes." },
              { title: "EXPERT INSTRUCTORS", desc: "Veteran maritime chief engineers and trade masters guiding your loop." },
              { title: "INDUSTRY READY", desc: "Heavy practical metrics ensuring day-one operational efficiency." }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="flex gap-4 items-start bg-[#0a1628]/40 border border-white/5 rounded-xl p-4 transition-all duration-300 hover:border-[#c9a84c]/20 hover:bg-[#0a1628]/60"
              >
                <div className="w-2 h-2 rounded-full bg-[#c9a84c] mt-2 shrink-0 animate-pulse" />
                <div>
                  <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed font-light">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}