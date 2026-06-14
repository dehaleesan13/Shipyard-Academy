import { motion } from "framer-motion";

export default function Vision() {
  const cards = [
    {
      num: "01",
      icon: "🎯",
      title: "Vision",
      content: "To train and empower youth with specialized shipyard skills, create stable global careers, and build a continuous pipeline of competent professionals supporting the nation's expanding maritime industrial sectors."
    },
    {
      num: "02",
      icon: "⚙️",
      title: "Purpose",
      points: [
        "Deliver industry-relevant, hands-on shipyard trade training metrics.",
        "Facilitate secure global career pathways in premium marine fields.",
        "Maintain absolute validation standards for engineering trainees.",
        "Operate as a benchmark trade assessment center for global recruiters."
      ]
    },
    {
      num: "03",
      icon: "🌊",
      title: "Impact",
      points: [
        "Unlocking direct placement access for skilled domestic workforce.",
        "Drastically improving quality metrics in shipyard repair pipelines.",
        "Establishing continuous talent layers for shipping infrastructure.",
        "Expanding high-earning commercial crew opportunities internationally."
      ]
    }
  ];

  return (
    <section className="bg-[#040d1a] py-24 px-4 sm:px-6 border-t border-[#c9a84c]/10" id="vision">
      <div className="mx-auto max-w-7xl">
        
        {/* Central Component Header */}
        <div className="text-center mb-16">
          <p className="text-[10px] font-bold tracking-[0.25em] text-gray-400 uppercase mb-3">OUR FOUNDATION</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-sans">
            Vision, Purpose <span className="text-[#c9a84c]">&</span> Impact
          </h2>
        </div>

        {/* 3-Column Premium Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 40 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15, ease: "easeOut" }}
              className="relative p-8 lg:p-10 rounded-xl bg-[#0a1628] border border-[#c9a84c]/10 overflow-hidden group hover:border-[#c9a84c]/30 transition-all duration-300 shadow-xl"
            >
              {/* Massive Structural Background Number Styling */}
              <div className="absolute -top-6 -right-2 text-[120px] lg:text-[140px] font-black text-white/[0.02] group-hover:text-[#c9a84c]/[0.03] transition-colors duration-500 z-0 select-none pointer-events-none font-sans">
                {card.num}
              </div>
              
              <div className="relative z-10">
                <span className="text-3xl mb-4 block filter drop-shadow-md select-none">{card.icon}</span>
                <h3 className="text-lg lg:text-xl font-bold text-[#c9a84c] uppercase mb-5 tracking-wider font-sans">
                  {card.title}
                </h3>
                
                {card.content ? (
                  <p className="text-gray-400 leading-relaxed text-xs sm:text-sm font-light">
                    {card.content}
                  </p>
                ) : (
                  <ul className="text-gray-400 text-xs sm:text-sm space-y-3.5 list-none pl-0 font-light">
                    {card.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex gap-2.5 items-start">
                        <span className="text-[#c9a84c]/40 font-mono text-[11px] mt-0.5">▪</span>
                        <span className="leading-normal">{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}