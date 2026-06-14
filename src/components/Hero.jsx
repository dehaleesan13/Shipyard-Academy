import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll, animate } from "framer-motion";

// Reusable Counter Engine Component for the numbers
function CoreRollingCounter({ targetValue, runtimeDuration = 1.6 }) {
  const elementReference = useRef(null);

  useEffect(() => {
    const node = elementReference.current;
    if (!node) return;

    const dynamicControlInstance = animate(0, targetValue, {
      duration: runtimeDuration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(currentProgressStep) {
        node.textContent = Math.floor(currentProgressStep);
      }
    });

    return () => dynamicControlInstance.stop();
  }, [targetValue, runtimeDuration]);

  return <span ref={elementReference} className="font-serif font-black">0</span>;
}

// Cinematic Burning Sparks Effect Component
function BurningSparksEffect() {
  const [sparks, setSparks] = useState([]);

  useEffect(() => {
    const generatedSparks = Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 4 + 4,
      initialY: Math.random() * 100 + 100,
    }));
    setSparks(generatedSparks);
  }, []);

  return (
    <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
      {sparks.map((spark) => (
        <motion.div
          key={spark.id}
          className="absolute rounded-full bg-gradient-to-t from-amber-400 to-orange-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]"
          style={{
            left: spark.left,
            bottom: "-10px",
            width: spark.size,
            height: spark.size * 1.5,
          }}
          animate={{
            y: ["0vh", "-110vh"],
            x: ["0px", `${(Math.random() - 0.5) * 120}px`],
            opacity: [0, 0.9, 0.4, 0],
            scale: [1, 1.2, 0.8, 0]
          }}
          transition={{
            duration: spark.duration,
            repeat: Infinity,
            delay: spark.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const layoutContainerRef = useRef(null);
  const { scrollY } = useScroll();

  const textTranslateY = useTransform(scrollY, [0, 600], [0, 120]);
  const textOpacityFade = useTransform(scrollY, [0, 450], [1, 0]);
  const assetBackgroundScale = useTransform(scrollY, [0, 1000], [1, 1.12]);

  const vectorCoordinateX = useMotionValue(0);
  const vectorCoordinateY = useMotionValue(0);

  const balancedSpringX = useSpring(vectorCoordinateX, { stiffness: 90, damping: 22 });
  const balancedSpringY = useSpring(vectorCoordinateY, { stiffness: 90, damping: 22 });

  const structuralPivotX = useTransform(balancedSpringY, [-0.5, 0.5], ["5deg", "-5deg"]);
  const structuralPivotY = useTransform(balancedSpringX, [-0.5, 0.5], ["-5deg", "5deg"]);

  const processVectorMovement = (event) => {
    if (!layoutContainerRef.current || window.innerWidth < 768) return;
    const currentBoundingBoxRect = layoutContainerRef.current.getBoundingClientRect();
    vectorCoordinateX.set((event.clientX - currentBoundingBoxRect.left) / currentBoundingBoxRect.width - 0.5);
    vectorCoordinateY.set((event.clientY - currentBoundingBoxRect.top) / currentBoundingBoxRect.height - 0.5);
  };

  const clearVectorMovement = () => {
    vectorCoordinateX.set(0);
    vectorCoordinateY.set(0);
  };

  return (
    <div 
      ref={layoutContainerRef}
      onMouseMove={processVectorMovement}
      onMouseLeave={clearVectorMovement}
      className="relative flex flex-col justify-between min-h-screen w-full bg-[#040d1a] pt-24 overflow-hidden perspective-[1500px]"
    >
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30 pointer-events-none"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1920&q=80')",
          scale: assetBackgroundScale,
        }}
      />
      
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#040d1a] via-[#040d1a]/85 to-transparent pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#040d1a] via-transparent to-transparent opacity-90 pointer-events-none" />

      <BurningSparksEffect />

      <div className="relative z-20 mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-4 sm:px-8 md:px-12 flex-grow">
        
        <motion.div 
          style={{ y: textTranslateY, opacity: textOpacityFade, rotateX: structuralPivotX, rotateY: structuralPivotY, transformStyle: "preserve-3d" }}
          className="lg:col-span-7 flex flex-col justify-center select-none"
        >
          <p className="text-[10px] sm:text-xs font-bold tracking-[0.3em] text-[#c9a84c] uppercase mb-4">
            INDIA'S PREMIER SHIPYARD TRAINING INSTITUTE
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.15] uppercase font-sans mb-6">
            MASTER THE ART <br />
            OF <span className="text-[#c9a84c]">SHIPYARD</span> <br />
            EXCELLENCE
          </h1>
          <p className="max-w-xl text-xs sm:text-sm md:text-base text-gray-400 font-light leading-relaxed mb-8">
            Specialized theoretical and practical training in shipyard repair and shipbuilding. 
            We prepare India's youth for high-demand global maritime careers.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#training" className="flex items-center gap-2 rounded-full bg-[#c9a84c] px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#040d1a] shadow-[0_4px_25px_rgba(201,168,76,0.35)] transition-all hover:scale-105">
              Explore Programs ↗
            </a>
            <a href="#enquire" className="rounded-full border border-gray-600 bg-transparent px-8 py-4 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-white/5">
              Enquire Now
            </a>
          </div>
        </motion.div>

        {/* Right Side: SLOWLY ROTATING REAL INDUSTRIAL ANCHOR IMAGE BLOCK matching image_464059.png */}
        <div className="hidden lg:flex lg:col-span-5 justify-center items-center relative h-full w-full select-none">
          <motion.div 
            className="w-76 h-76 flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{
              duration: 45, // Leisurely full loop over 45 seconds
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <img 
              src="/public/anchor.png" 
              alt="Maritime Anchor Asset" 
              className="w-full h-full object-contain opacity-5 mix-blend-screen select-none pointer-events-none filter brightness-120 drop-shadow-[0_0_30px_rgba(255,255,255,0.05)]"
            />
          </motion.div>
        </div>
      </div>

      {/* Solid Premium Gold Statistics Count-Up Bar Block */}
      <div className="w-full bg-[#c9a84c] py-8 shadow-[0_-10px_35px_rgba(0,0,0,0.3)] z-20 mt-12">
        <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-y-6 md:gap-y-0 px-4 text-[#040d1a]">
          
          <div className="flex flex-col items-center justify-center text-center border-r border-[#040d1a]/10">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-extrabold tracking-tight">
              <CoreRollingCounter targetValue={11} />+
            </h3>
            <p className="mt-1.5 text-[9px] sm:text-[11px] font-extrabold tracking-widest uppercase font-sans">
              Training Programs
            </p>
          </div>

          <div className="flex flex-col items-center justify-center text-center sm:border-r border-[#040d1a]/10">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-extrabold tracking-tight">
              <CoreRollingCounter targetValue={3} />+
            </h3>
            <p className="mt-1.5 text-[9px] sm:text-[11px] font-extrabold tracking-widest uppercase font-sans">
              Departments
            </p>
          </div>

          <div className="flex flex-col items-center justify-center text-center border-r border-[#040d1a]/10">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-extrabold tracking-tight">
              <CoreRollingCounter targetValue={100} />%
            </h3>
            <p className="mt-1.5 text-[9px] sm:text-[11px] font-extrabold tracking-widest uppercase font-sans">
              Job Ready Output
            </p>
          </div>

          <div className="flex flex-col items-center justify-center text-center">
            <div className="text-xl sm:text-2xl md:text-3xl filter drop-shadow-sm select-none mb-1">
              ⚓
            </div>
            <p className="text-[9px] sm:text-[11px] font-extrabold tracking-widest uppercase font-sans">
              Maritime Excellence
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}