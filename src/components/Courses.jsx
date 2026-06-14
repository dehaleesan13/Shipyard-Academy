import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const programs = [
  { id: 1, category: "Mechanical", title: "VALVE TRAINING", desc: "Master valve classifications, internal tolerances, overhaul steps, and static seat installation." },
  { id: 2, category: "Mechanical", title: "PUMP TRAINING", desc: "Marine auxiliary pump servicing, dynamic shaft alignment, gland packing, and operational pressure safety." },
  { id: 3, category: "Mechanical", title: "COOLER TRAINING", desc: "Tube-bundle heat exchanger maintenance, chemical flushing steps, ultrasonic testing, and performance mapping." },
  { id: 4, category: "Mechanical", title: "FIXED PITCH PROPELLER", desc: "Propeller blade inspection, high-speed polishing, dynamic pitch measurement, and precision taper fitting." },
  { id: 5, category: "Steel", title: "ABRASIVE GRINDING", desc: "Industrial disk selection, surface prep criteria, root-run cleaning, and high-speed grinding safety lines." },
  { id: 6, category: "Steel", title: "BASIC STEEL WORK", desc: "Structural fabrication parameters, oxygen-acetylene cutting geometry, line alignment, and tack methods." },
  { id: 7, category: "Steel", title: "BASIC WELDING", desc: "Multi-position SMAW arc, MIG/MAG configurations, root penetration evaluation, and structural fusion safety." },
  { id: 8, category: "Supporting", title: "SCAFFOLD ERECT & DISMANTLE", desc: "Tubular standard spacing, coupler torque maximums, safe working platform rules, and teardown sequencing." },
  { id: 9, category: "Supporting", title: "SLINGER / SIGNALER", desc: "Rigging geometry calculation, weight distribution criteria, crane signaling protocols, and master link selection." },
  { id: 10, category: "Supporting", title: "MANUAL HANDLING", desc: "Ergonomic lift postures, center-of-gravity calculation, weight limitations, and multi-operator carrying dynamics." },
  { id: 11, category: "Supporting", title: "COUNTERBALANCE LIFT TRUCK", desc: "Mast control configurations, load center calculation, tier-stacking rules, and indoor/outdoor terrain maneuver safety." },
];

export default function Courses() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredPrograms = programs.filter(
    (prog) => activeFilter === "All" || prog.category === activeFilter
  );

  return (
    <section className="bg-[#040d1a] py-24 px-4 sm:px-6 border-t border-[#c9a84c]/10" id="training">
      <div className="mx-auto max-w-7xl">
        
        {/* Responsive Typography Header Layout */}
        <div className="mb-12">
          <p className="text-[10px] font-bold tracking-[0.25em] text-gray-400 uppercase mb-3">PROGRAMS</p>
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight font-sans">
              Our Training Programs
            </h2>
            
            {/* Filter Selection Pills */}
            <div className="flex flex-wrap gap-2">
              {["All", "Mechanical", "Steel", "Supporting"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-5 sm:px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 focus:outline-none ${
                    activeFilter === filter
                      ? "bg-[#c9a84c] text-[#040d1a] shadow-[0_4px_15px_rgba(201,168,76,0.3)]"
                      : "border border-[#c9a84c]/20 text-gray-300 hover:border-[#c9a84c] hover:text-[#c9a84c]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Multi-Column Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((prog) => (
              <motion.div
                key={prog.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-[#0a1628] border border-[#c9a84c]/10 p-6 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c9a84c]/30"
              >
                <div>
                  <span className="text-[9px] font-bold tracking-widest text-[#c9a84c] bg-[#c9a84c]/5 border border-[#c9a84c]/10 rounded px-2.5 py-0.5 uppercase block w-fit mb-4">
                    {prog.category}
                  </span>
                  <h3 className="mb-3 text-base font-bold text-white uppercase tracking-wide leading-tight font-sans">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    {prog.desc}
                  </p>
                </div>
                
                {/* Micro-Interaction Highlight Prompt */}
                <div className="mt-6 flex items-center text-xs font-bold uppercase tracking-wider text-[#c9a84c] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Enquire Route <span className="ml-1.5 text-sm">→</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}