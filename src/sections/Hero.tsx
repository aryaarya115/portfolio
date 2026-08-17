import { ArrowRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="min-h-[70vh] flex flex-col justify-center gap-8 md:gap-12 py-12">
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 2.2 }}
        className="flex flex-col gap-4"
      >
        <p className="text-metadata text-terracotta">{portfolio.candidate.role}</p>
        <h1 className="text-5xl md:text-[80px] leading-[1.1] font-semibold text-ink max-w-4xl tracking-tight">
          Hi, I'm Kapil.<br/>
          I build intelligent systems and backend products.
        </h1>
      </motion.div>
      
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 2.6 }}
        className="text-body max-w-2xl"
      >
        {portfolio.candidate.about}
      </motion.p>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 2.8 }}
        className="flex flex-col sm:flex-row gap-4 mt-4"
      >
        <a href="#work" className="btn-primary">
          View My Work <ArrowRight size={18} />
        </a>
        <a href="#contact" className="btn-secondary">
          Get In Touch <ArrowRight size={18} />
        </a>
      </motion.div>

    </section>
  );
}
