import { ArrowRight, Award, Cloud, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedHeading from '../components/AnimatedHeading';

import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

export default function ProofOfWorkHighlight() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, x: 50 },
    show: { 
      opacity: 1, 
      x: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section className="py-24 border-t border-border-beige w-full bg-cream-alt">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-terracotta font-bold mb-4 block">
              Verified Excellence
            </span>
            <AnimatedHeading text="Credentials" className="text-4xl md:text-6xl font-semibold leading-tight text-ink tracking-tight" />
          </div>
          <Link 
            to="/experience" 
            className="inline-flex items-center gap-2 text-[11px] md:text-xs font-bold text-ink hover:text-terracotta transition-colors uppercase tracking-[0.2em] group"
          >
            View Proof of Work <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          <motion.div variants={item} className="bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-8 md:p-10 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-full bg-cream border border-[#D9CFC0] flex items-center justify-center text-terracotta mb-6 group-hover:scale-110 transition-transform">
              <Award size={24} strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-2xl font-bold text-ink tracking-tight mb-2">HackWithInfy</div>
              <div className="text-sm font-semibold text-muted">Infosys Certification</div>
            </div>
          </motion.div>

          <motion.div variants={item} className="bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-8 md:p-10 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-full bg-cream border border-[#D9CFC0] flex items-center justify-center text-terracotta mb-6 group-hover:scale-110 transition-transform">
              <GraduationCap size={24} strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-2xl font-bold text-ink tracking-tight mb-2">NPTEL Silver Elite</div>
              <div className="text-sm font-semibold text-muted">Data Structures & Algorithms</div>
            </div>
          </motion.div>

          <motion.div variants={item} className="bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-8 md:p-10 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-full bg-cream border border-[#D9CFC0] flex items-center justify-center text-terracotta mb-6 group-hover:scale-110 transition-transform">
              <Cloud size={24} strokeWidth={1.5} />
            </div>
            <div>
              <div className="text-2xl font-bold text-ink tracking-tight mb-2">OCI Certified</div>
              <div className="text-sm font-semibold text-muted">Oracle Cloud Infrastructure</div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
