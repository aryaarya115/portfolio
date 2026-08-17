import { motion, useScroll, useTransform } from 'framer-motion';
import type { Variants } from 'framer-motion';

export default function HeroVisual() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const y = useTransform(scrollY, [0, 300], [0, -20]);

  // Framer motion variants for staggered entry
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 10 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  const pathVariants: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 1.2, ease: "easeInOut", delay: 0.5 }
    }
  };

  return (
    <motion.div 
      className="relative w-full max-w-[400px] aspect-square flex items-center justify-center pointer-events-auto"
      style={{ opacity, y }}
      initial="hidden"
      animate="show"
      variants={container}
    >
      {/* SVG Container for Lines & Particles */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none" 
        viewBox="0 0 400 400" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Subtle gradient for lines */}
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D9CFC0" stopOpacity="0.4" />
            <stop offset="0.5" stopColor="#C15B3D" stopOpacity="0.3" />
            <stop offset="1" stopColor="#D9CFC0" stopOpacity="0.4" />
          </linearGradient>

          {/* Particle animation */}
          <motion.circle 
            id="particle" 
            r="3" 
            fill="#C15B3D" 
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 1, 1, 0],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </defs>

        {/* --- CONNECTION LINES --- */}
        <g stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="4 4" strokeLinecap="round">
          {/* Gen AI -> AI Engine */}
          <motion.path variants={pathVariants} d="M 120 110 C 120 150, 180 160, 200 180" />
          {/* RAG -> AI Engine */}
          <motion.path variants={pathVariants} d="M 280 110 C 280 150, 220 160, 200 180" />
          {/* AI Engine -> Backend */}
          <motion.path variants={pathVariants} d="M 200 220 L 200 260 L 150 260 L 150 290" />
          {/* AI Engine -> Database */}
          <motion.path variants={pathVariants} d="M 200 220 L 200 260 L 250 260 L 250 290" />
          {/* Backend/DB -> Product */}
          <motion.path variants={pathVariants} d="M 150 330 C 150 360, 190 350, 200 370" />
          <motion.path variants={pathVariants} d="M 250 330 C 250 360, 210 350, 200 370" />
        </g>
      </svg>

      {/* Floating Tech Labels */}
      <motion.div variants={item} className="absolute top-[5%] left-[0%] text-[9px] font-bold text-muted uppercase tracking-widest bg-cream/50 px-2 py-1 rounded backdrop-blur-sm border border-border-beige/50">PyTorch</motion.div>
      <motion.div variants={item} className="absolute top-[20%] right-[0%] text-[9px] font-bold text-muted uppercase tracking-widest bg-cream/50 px-2 py-1 rounded backdrop-blur-sm border border-border-beige/50">LangGraph</motion.div>
      <motion.div variants={item} className="absolute bottom-[25%] left-[-5%] text-[9px] font-bold text-muted uppercase tracking-widest bg-cream/50 px-2 py-1 rounded backdrop-blur-sm border border-border-beige/50">FastAPI</motion.div>
      <motion.div variants={item} className="absolute bottom-[30%] right-[-5%] text-[9px] font-bold text-muted uppercase tracking-widest bg-cream/50 px-2 py-1 rounded backdrop-blur-sm border border-border-beige/50">PostgreSQL</motion.div>
      <motion.div variants={item} className="absolute bottom-[5%] right-[10%] text-[9px] font-bold text-muted uppercase tracking-widest bg-cream/50 px-2 py-1 rounded backdrop-blur-sm border border-border-beige/50">React</motion.div>

      {/* --- NODES --- */}

      {/* GENERATIVE AI */}
      <motion.div 
        variants={item}
        className="absolute top-[20%] left-[20%] -translate-x-1/2 -translate-y-1/2 bg-[#FBF8F2] border border-[#D9CFC0] rounded-xl px-4 py-2 text-xs font-bold text-ink uppercase tracking-widest shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-terracotta transition-all cursor-default group z-10"
      >
        Generative AI
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-ink text-cream text-[9px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          LLMs · Agents
        </span>
      </motion.div>

      {/* RAG */}
      <motion.div 
        variants={item}
        className="absolute top-[20%] right-[20%] translate-x-1/2 -translate-y-1/2 bg-[#FBF8F2] border border-[#D9CFC0] rounded-xl px-4 py-2 text-xs font-bold text-ink uppercase tracking-widest shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-terracotta transition-all cursor-default group z-10"
      >
        RAG
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-ink text-cream text-[9px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Retrieval & Embeddings
        </span>
      </motion.div>

      {/* AI ENGINE (Central, Breathing) */}
      <motion.div 
        variants={item}
        className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-20"
      >
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="bg-ink border-2 border-terracotta/30 rounded-2xl px-6 py-4 text-sm font-bold text-cream uppercase tracking-widest shadow-lg hover:shadow-xl hover:-translate-y-1 hover:border-terracotta transition-all cursor-default group relative flex items-center justify-center"
        >
          AI ENGINE
          {/* Pulse ring */}
          <div className="absolute inset-0 rounded-2xl border border-terracotta/40 animate-ping opacity-20" style={{ animationDuration: '4s' }} />
        </motion.div>
      </motion.div>

      {/* BACKEND */}
      <motion.div 
        variants={item}
        className="absolute bottom-[20%] left-[25%] -translate-x-1/2 translate-y-1/2 bg-[#FBF8F2] border border-[#D9CFC0] rounded-xl px-4 py-2 text-xs font-bold text-ink uppercase tracking-widest shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-terracotta transition-all cursor-default group z-10"
      >
        Backend
        <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-ink text-cream text-[9px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          APIs · Data Processing
        </span>
      </motion.div>

      {/* DATABASE */}
      <motion.div 
        variants={item}
        className="absolute bottom-[20%] right-[25%] translate-x-1/2 translate-y-1/2 bg-[#FBF8F2] border border-[#D9CFC0] rounded-xl px-4 py-2 text-xs font-bold text-ink uppercase tracking-widest shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-terracotta transition-all cursor-default group z-10"
      >
        Database
        <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-ink text-cream text-[9px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Relational · Vector
        </span>
      </motion.div>

      {/* PRODUCT */}
      <motion.div 
        variants={item}
        className="absolute bottom-[0%] left-[50%] -translate-x-1/2 translate-y-1/2 bg-[#FBF8F2] border border-[#D9CFC0] rounded-xl px-5 py-2 text-xs font-bold text-terracotta uppercase tracking-[0.3em] shadow-sm hover:shadow-md hover:-translate-y-1 hover:border-terracotta transition-all cursor-default z-10"
      >
        Product
      </motion.div>

    </motion.div>
  );
}
