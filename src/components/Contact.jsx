import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";

const TiltCard = ({ children }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative rounded-xl border border-[#c9a84c]/10 bg-[#0a1628] p-6 shadow-xl transition-all duration-300 hover:border-[#c9a84c]/30 cursor-pointer"
    >
      <div style={{ transform: "translateZ(30px)" }}>{children}</div>
    </motion.div>
  );
};

export default function Contact() {
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setShowModal(true);
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <section className="bg-[#040d1a] pt-24 pb-12 px-4 sm:px-6 border-t border-[#c9a84c]/10" id="contact">
      
      {/* Invisible worker interceptor frame */}
      <iframe name="background_submission_worker" style={{ display: "none" }}></iframe>

      {/* PART 1: Begin Your Maritime Career Form Array */}
      <div className="mx-auto max-w-4xl mb-32" id="enquire">
        <div className="text-center mb-12">
          <p className="text-[10px] font-bold tracking-[0.25em] text-gray-400 uppercase mb-3">GET STARTED</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-sans">
            Begin Your Maritime Career
          </h2>
        </div>

        <motion.form 
          action="https://docs.google.com/forms/u/0/d/e/1FAIpQLSdcF6Mv2O1GZ8K_Pst-WwR_lHn0yI0K7w-2679ZJ9_L_PzQ6w/formResponse" 
          method="POST"
          target="background_submission_worker"
          onSubmit={handleFormSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input type="text" name="entry.111111111" placeholder="Full Name" required className="w-full rounded-lg border border-white/10 bg-[#0a1628] px-5 py-4 text-white placeholder-gray-500 focus:border-[#c9a84c] focus:outline-none transition-all duration-300 text-sm font-light" />
            <input type="tel" name="entry.222222222" placeholder="Mobile Number" required className="w-full rounded-lg border border-white/10 bg-[#0a1628] px-5 py-4 text-white placeholder-gray-500 focus:border-[#c9a84c] focus:outline-none transition-all duration-300 text-sm font-light" />
          </div>
          <input type="email" name="entry.333333333" placeholder="Email Address" required className="w-full rounded-lg border border-white/10 bg-[#0a1628] px-5 py-4 text-white placeholder-gray-500 focus:border-[#c9a84c] focus:outline-none transition-all duration-300 text-sm font-light" />
          
          {/* Mapped Selector containing all 11 courses explicitly */}
          <div className="relative">
            <select name="entry.444444444" required className="w-full rounded-lg border border-white/10 bg-[#0a1628] px-5 py-4 text-gray-400 focus:border-[#c9a84c] focus:outline-none transition-all duration-300 appearance-none text-sm font-light">
              <option value="" disabled selected>Select a Training Program</option>
              <optgroup label="Mechanical Department">
                <option value="Valve Training">Valve Training</option>
                <option value="Pump Training">Pump Training</option>
                <option value="Cooler Training">Cooler Training</option>
                <option value="Fixed Pitch Propeller">Fixed Pitch Propeller</option>
              </optgroup>
              <optgroup label="Steel Department">
                <option value="Abrasive Grinding">Abrasive Grinding</option>
                <option value="Basic Steel Work">Basic Steel Work</option>
                <option value="Basic Welding">Basic Welding</option>
              </optgroup>
              <optgroup label="Supporting Trade Department">
                <option value="Scaffold Erect & Dismantle">Scaffold Erect & Dismantle</option>
                <option value="Slinger / Signaler">Slinger / Signaler</option>
                <option value="Manual Handling">Manual Handling</option>
                <option value="Counterbalance Lift Truck">Counterbalance Lift Truck</option>
              </optgroup>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-gray-500">▼</div>
          </div>

          <textarea name="entry.555555555" rows="4" placeholder="Message / Questions" className="w-full rounded-lg border border-white/10 bg-[#0a1628] px-5 py-4 text-white placeholder-gray-500 focus:border-[#c9a84c] focus:outline-none transition-all duration-300 resize-none text-sm font-light"></textarea>
          
          <div className="flex justify-center mt-8">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="rounded-full bg-[#c9a84c] px-12 py-4 text-xs font-bold uppercase tracking-wider text-[#040d1a] transition-all duration-300 hover:scale-105 hover:bg-[#e8c96a] shadow-[0_0_25px_rgba(201,168,76,0.25)] disabled:opacity-50"
            >
              {isSubmitting ? "Processing..." : "Submit Enquiry"}
            </button>
          </div>
        </motion.form>
      </div>

      {/* PART 2: Let's Connect Module Layout */}
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <p className="text-[10px] font-bold tracking-[0.25em] text-gray-400 uppercase mb-3">GET IN TOUCH</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-sans">
            Let's Connect
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start perspective-[1000px]">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-4">
            <TiltCard>
              <p className="text-[9px] font-bold tracking-widest text-gray-500 uppercase mb-1">Email</p>
              <p className="text-white font-medium text-sm">mohan@shipyardexcellenceacademy.com</p>
            </TiltCard>
            <TiltCard>
              <p className="text-[9px] font-bold tracking-widest text-gray-500 uppercase mb-1">Mobile</p>
              <p className="text-white font-medium text-sm">+91 6374510399</p>
            </TiltCard>
            <TiltCard>
              <p className="text-[9px] font-bold tracking-widest text-gray-500 uppercase mb-1">Office</p>
              <p className="text-white font-medium text-sm">+91 7598769352</p>
            </TiltCard>
            <TiltCard>
              <p className="text-[9px] font-bold tracking-widest text-gray-500 uppercase mb-1">WhatsApp</p>
              <a href="https://wa.me/916374510399" target="_blank" rel="noopener noreferrer" className="text-[#c9a84c] font-medium text-sm flex items-center gap-2 hover:underline">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Chat directly on WhatsApp
              </a>
            </TiltCard>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-xl border border-[#c9a84c]/10 bg-[#0a1628] p-8 shadow-2xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Name" className="w-full border-b border-gray-700 bg-transparent px-0 py-3 text-sm text-white focus:border-[#c9a84c] focus:outline-none transition-all duration-300 font-light" />
                <input type="tel" placeholder="Phone" className="w-full border-b border-gray-700 bg-transparent px-0 py-3 text-sm text-white focus:border-[#c9a84c] focus:outline-none transition-all duration-300 font-light" />
              </div>
              <input type="email" placeholder="Email" className="w-full border-b border-gray-700 bg-transparent px-0 py-3 text-sm text-white focus:border-[#c9a84c] focus:outline-none transition-all duration-300 font-light" />
              <textarea rows="3" placeholder="Your message" className="w-full border-b border-gray-700 bg-transparent px-0 py-3 text-sm text-white focus:border-[#c9a84c] focus:outline-none transition-all duration-300 resize-none font-light"></textarea>
              <button type="button" className="w-full rounded bg-[#c9a84c] py-3.5 text-xs font-bold uppercase tracking-wider text-[#040d1a] transition-all duration-300 hover:bg-[#e8c96a]">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* CUSTOM SUCCESS MODAL OVERLAY */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#040d1a]/85 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              className="relative w-full max-w-md overflow-hidden rounded-xl bg-[#0a1628] border border-[#c9a84c]/20 p-8 text-center shadow-2xl"
            >
              <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#c9a84c]/10 text-[#c9a84c]">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2 font-sans">Enquiry Transmitted</h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed mb-6">
                Thank you for applying. Your records have been updated inside the registry database system. Our team will contact you shortly.
              </p>
              <button onClick={() => setShowModal(false)} className="w-full rounded bg-[#c9a84c] py-3 text-xs font-bold uppercase tracking-wider text-[#040d1a] transition-colors hover:bg-[#e8c96a]">
                Return to Portal
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}