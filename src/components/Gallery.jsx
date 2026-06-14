import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    { 
      src: "/public/gallery1.jpg", 
      title: "Marine Engine & Valve Diagnostics" 
    },
    { 
      src: "/public/gallery2.png", 
      title: "Precision Arc & Heavy Steel Welding" 
    },
    { 
      src: "/public/gallery3.jpg", 
      title: "Hull Maintenance & Structural Rigging" 
    },
    { 
      src: "/public/gallery4.jpg", 
      title: "Shipyard Infrastructure & Crane Logistics" 
    },
  ];

  return (
    <section className="bg-[#040d1a] py-24 px-4 sm:px-6 border-t border-[#c9a84c]/10" id="gallery">
      <div className="mx-auto max-w-7xl">
        
        <div className="text-center mb-16">
          <p className="text-[10px] font-bold tracking-[0.25em] text-gray-400 uppercase mb-3">GALLERY</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight font-sans">
            Training In Action
          </h2>
        </div>

        {/* Staggered Reveal Video Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="relative h-64 md:h-80 rounded-xl overflow-hidden group border border-[#c9a84c]/10 bg-[#0a1628] shadow-lg"
            >
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90 contrast-105"
              />
              {/* Soft visual layer blending gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#040d1a]/95 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-500" />
              
              <div className="absolute bottom-6 left-6 z-10 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                <p className="text-[9px] font-bold text-[#c9a84c] tracking-widest uppercase mb-1">FIELD CAPTURE</p>
                <h4 className="text-white font-bold text-base tracking-wide uppercase font-sans">{img.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}