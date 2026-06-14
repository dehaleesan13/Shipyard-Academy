import { motion } from "framer-motion";

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/916374510399?text=Hello!%20I%20am%20interested%20in%20enrolling%20at%20Shipyard%20Excellence%20Academy.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center justify-center">
      {/* Glow Rings Animation Layer */}
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute h-14 w-14 rounded-full bg-green-500 pointer-events-none"
      />

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition-colors hover:bg-green-400"
        title="Chat with Admissions"
      >
        <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm12.018-2.03c1.802 0 3.557-.483 5.093-1.397l.365-.217 3.784.992-.1009-3.693.238-.378c.995-1.584 1.52-3.425 1.518-5.311.003-5.542-4.46-10.01-9.965-10.01-2.67 0-5.182 1.042-7.073 2.936-1.891 1.895-2.93 4.41-2.933 7.084-.002 5.544 4.463 10.011 9.968 10.011z" />
        </svg>
      </motion.a>
    </div>
  );
}