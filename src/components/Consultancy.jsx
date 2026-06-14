import { motion } from "framer-motion";

export default function Consultancy() {
  const services = [
    {
      icon: (
        <svg className="w-6 h-6 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: "MANPOWER CONSULTANCIES",
      desc: "Specialized third-party independent testing ecosystems for screening local and global contract applicants.",
    },
    {
      icon: (
        <svg className="w-6 h-6 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21V10m0 0a2 2 0 100-4 2 2 0 000 4zm0 11l-4-4m4 4l4-4M4 4h16" />
        </svg>
      ),
      title: "SHIPYARDS",
      desc: "Comprehensive skills auditing, tier-ranking, and trade qualification matrix solutions for active workforces.",
    },
    {
      icon: (
        <svg className="w-6 h-6 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: "CONTRACTORS",
      desc: "Validation processing, legal trade certifications, and welding record safety compliance frameworks.",
    },
  ];

  return (
    <section className="bg-[#040d1a] py-24 px-4 sm:px-6 border-t border-[#c9a84c]/10" id="consultancy">
      <div className="mx-auto max-w-7xl">
        
        {/* Core Description Header */}
        <div className="text-center mb-16">
          <p className="text-[10px] font-bold tracking-[0.25em] text-gray-400 uppercase mb-3">SERVICES</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-sans mb-4">
            CONSULTANCY <span className="text-[#c9a84c]">&</span> TRADE TESTING
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-xs sm:text-sm font-light leading-relaxed">
            Independent objective skills validation systems engineered explicitly to stabilize quality standards within international commercial marine ecosystems.
          </p>
        </div>

        {/* Scalable Service Stack Column Mapping */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.15, ease: "easeOut" }}
              className="flex flex-col items-center text-center p-8 rounded-xl bg-[#0a1628] border border-[#c9a84c]/10 shadow-xl hover:border-[#c9a84c]/30 transition-all duration-300"
            >
              {/* Shield Icon Frame Background */}
              <div className="w-14 h-14 rounded-full bg-[#040d1a] border border-[#c9a84c]/20 flex items-center justify-center shadow-inner mb-6">
                {item.icon}
              </div>
              <h3 className="text-white font-bold text-xs sm:text-sm tracking-wider uppercase mb-3 font-sans">
                {item.title}
              </h3>
              <p className="text-gray-400 text-xs font-light leading-relaxed max-w-xs">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}