import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, Mail, FileDown, ArrowUpRight, Terminal, Database, Cpu, Cloud, Box, Search, Utensils, Palette } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { useNavigate } from 'react-router-dom';

export default function BentoNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleNavigate = (id: string) => {
    setIsOpen(false);
    
    const routeMap: Record<string, string> = {
      about: '/about',
      skills: '/skills',
      work: '/projects',
      achievements: '/experience',
      journey: '/experience',
      experience: '/experience',
      contact: '/contact'
    };

    if (window.location.pathname === '/') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    if (routeMap[id]) {
      navigate(routeMap[id]);
      window.scrollTo(0, 0); // Ensure scroll to top on navigation
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.1
      }
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.98 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
    },
    exit: { opacity: 0, scale: 0.96, transition: { duration: 0.2 } }
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="bento-menu"
        aria-label="Open Navigation"
        className="flex items-center gap-2 bg-cream-alt border border-border-beige px-4 py-2 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-ink font-medium"
        style={{ opacity: isOpen ? 0 : 1, pointerEvents: isOpen ? 'none' : 'auto' }}
      >
        MENU <Menu size={16} className="text-terracotta" />
      </button>

      {/* Modal Portal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 pointer-events-none">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-[#28231e]/15 backdrop-blur-[2px] pointer-events-auto"
                onClick={() => setIsOpen(false)}
              />

              {/* Menu Container */}
              <motion.div
                id="bento-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Navigation Menu"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                className="bg-cream-alt border border-border-beige p-4 md:p-6 rounded-[32px] shadow-2xl relative w-[95vw] md:w-[90vw] max-w-[1100px] h-[90vh] md:h-[80vh] max-h-[800px] overflow-hidden pointer-events-auto flex flex-col"
              >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-20 p-2 bg-cream-alt rounded-full border border-border-beige text-ink hover:text-terracotta transition-colors shadow-sm"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>

              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="grid grid-cols-2 md:grid-cols-4 grid-rows-6 md:grid-rows-3 gap-3 md:gap-4 mt-12 md:mt-0 p-1 md:p-2 h-full w-full min-h-0 flex-1"
              >
                {/* ABOUT */}
                <motion.button 
                  variants={itemVariants}
                  onClick={() => handleNavigate('about')} 
                  className="col-span-1 md:col-span-1 row-span-2 bg-[#FBF8F2] rounded-3xl p-4 md:p-6 flex flex-col items-start justify-between relative group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-[#EAE3D6] text-left overflow-hidden min-h-0 h-full w-full"
                >
                  <div className="flex flex-col gap-2 md:gap-3">
                    <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-muted font-bold">A Web Developer</span>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-ink leading-[1.1] tracking-tight">Kapil<br/>Arya</h3>
                    <p className="text-xs md:text-sm text-muted italic mt-1 md:mt-2 leading-relaxed hidden md:block line-clamp-3">
                      a B.Tech student passionate about full-stack development, scalable infrastructure, and AI/ML.
                    </p>
                  </div>
                  <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-ink text-cream flex items-center justify-center mt-auto self-end group-hover:scale-110 group-hover:bg-terracotta transition-all shadow-md shrink-0">
                    <ArrowUpRight size={20} />
                  </div>
                </motion.button>

                {/* ICONS GRID */}
                <motion.div variants={itemVariants} className="col-span-1 md:col-span-1 row-span-2 grid grid-cols-2 grid-rows-2 gap-3 md:gap-4 min-h-0 h-full w-full">
                   <a href={portfolio.candidate.socials.github} target="_blank" rel="noreferrer" className="bg-[#FBF8F2] rounded-3xl flex flex-col gap-1 md:gap-2 items-center justify-center text-ink hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-[#EAE3D6] hover:text-terracotta h-full w-full min-h-0 group">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="md:w-7 md:h-7 group-hover:scale-110 transition-transform"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                     <span className="text-[9px] font-bold uppercase tracking-widest text-muted">GitHub</span>
                   </a>
                   <button onClick={() => handleNavigate('contact')} className="bg-[#FBF8F2] rounded-3xl flex flex-col gap-1 md:gap-2 items-center justify-center text-ink hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-[#EAE3D6] hover:text-terracotta h-full w-full min-h-0 group">
                     <Mail size={24} strokeWidth={1.5} className="md:w-7 md:h-7 group-hover:scale-110 transition-transform" />
                     <span className="text-[9px] font-bold uppercase tracking-widest text-muted">Email</span>
                   </button>
                   <a href={portfolio.candidate.socials.linkedin} target="_blank" rel="noreferrer" className="bg-[#FBF8F2] rounded-3xl flex flex-col gap-1 md:gap-2 items-center justify-center text-ink hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-[#EAE3D6] hover:text-terracotta h-full w-full min-h-0 group">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="md:w-7 md:h-7 group-hover:scale-110 transition-transform"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                     <span className="text-[9px] font-bold uppercase tracking-widest text-muted">LinkedIn</span>
                   </a>
                   <a href="#" target="_blank" rel="noreferrer" className="bg-[#FBF8F2] rounded-3xl flex flex-col gap-1 md:gap-2 items-center justify-center text-ink hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-[#EAE3D6] hover:text-terracotta h-full w-full min-h-0 group">
                     <FileDown size={24} strokeWidth={1.5} className="md:w-7 md:h-7 group-hover:scale-110 transition-transform" />
                     <span className="text-[9px] font-bold uppercase tracking-widest text-muted">Resume</span>
                   </a>
                </motion.div>

                {/* HERO TEXT */}
                <motion.div variants={itemVariants} className="col-span-2 md:col-span-2 row-span-2 bg-[#E5DACB] rounded-3xl p-6 md:p-12 flex items-center justify-center border border-[#D9CFC0] shadow-inner overflow-hidden min-h-0 h-full w-full">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold text-[#8A4A24] text-center leading-[1.1] tracking-tight">
                    Building Skills<br/>For Future.
                  </h2>
                </motion.div>

                {/* SKILLS */}
                <motion.button 
                  variants={itemVariants}
                  onClick={() => handleNavigate('skills')} 
                  className="col-span-1 md:col-span-1 row-span-1 bg-[#FBF8F2] rounded-3xl p-4 md:p-6 flex flex-col justify-between group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-[#EAE3D6] text-left overflow-hidden min-h-0 h-full w-full"
                >
                  <div className="grid grid-cols-3 gap-y-2 gap-x-2 md:gap-y-4 mb-4 md:mb-6 w-4/5 text-ink/80 h-full overflow-hidden items-start">
                     <Code2 size={20} className="md:w-[22px] md:h-[22px]" strokeWidth={1.5} />
                     <Terminal size={20} className="md:w-[22px] md:h-[22px]" strokeWidth={1.5} />
                     <Database size={20} className="md:w-[22px] md:h-[22px]" strokeWidth={1.5} />
                     <Cpu size={20} className="md:w-[22px] md:h-[22px] hidden md:block" strokeWidth={1.5} />
                     <Cloud size={20} className="md:w-[22px] md:h-[22px] hidden md:block" strokeWidth={1.5} />
                     <Box size={20} className="md:w-[22px] md:h-[22px] hidden md:block" strokeWidth={1.5} />
                  </div>
                  <div className="flex justify-between items-end w-full mt-auto">
                    <div className="flex flex-col">
                      <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-muted font-bold mb-1">Most Use</span>
                      <span className="text-lg md:text-xl lg:text-2xl font-semibold text-ink">Skills</span>
                    </div>
                    <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-ink text-cream flex items-center justify-center group-hover:scale-110 group-hover:bg-terracotta transition-all shadow-md shrink-0">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </motion.button>

                {/* PROJECTS */}
                <motion.button 
                  variants={itemVariants}
                  onClick={() => handleNavigate('work')} 
                  className="col-span-2 md:col-span-2 row-span-1 bg-[#FBF8F2] rounded-3xl p-4 md:p-6 flex flex-col justify-between group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-[#EAE3D6] text-left overflow-hidden min-h-0 h-full w-full"
                >
                  <div className="flex gap-2 md:gap-4 mb-4 md:mb-6 w-full h-full min-h-0">
                     <div className="flex-1 bg-[#FDFBF7] border border-[#EAE3D6] rounded-2xl p-2 md:p-4 flex flex-col items-center justify-center gap-2 shadow-sm group-hover:border-terracotta/30 transition-colors h-full">
                       <Search size={20} className="text-terracotta/70 md:w-6 md:h-6" strokeWidth={1.5} />
                       <span className="text-[8px] md:text-[10px] uppercase tracking-widest text-terracotta font-semibold text-center line-clamp-1">Veristream</span>
                     </div>
                     <div className="flex-1 bg-[#FDFBF7] border border-[#EAE3D6] rounded-2xl p-2 md:p-4 flex flex-col items-center justify-center gap-2 shadow-sm group-hover:border-terracotta/30 transition-colors h-full">
                       <Utensils size={20} className="text-terracotta/70 md:w-6 md:h-6" strokeWidth={1.5} />
                       <span className="text-[8px] md:text-[10px] uppercase tracking-widest text-terracotta font-semibold text-center line-clamp-1">Cook With Me</span>
                     </div>
                  </div>
                  <div className="flex justify-between items-end w-full mt-auto">
                    <div className="flex flex-col">
                      <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-muted font-bold mb-1">Showcase</span>
                      <span className="text-lg md:text-xl lg:text-2xl font-semibold text-ink">Projects</span>
                    </div>
                    <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-ink text-cream flex items-center justify-center group-hover:scale-110 group-hover:bg-terracotta transition-all shadow-md shrink-0">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </motion.button>

                {/* EXPERIENCE */}
                <motion.button 
                  variants={itemVariants}
                  onClick={() => handleNavigate('experience')} 
                  className="col-span-1 md:col-span-1 row-span-1 bg-[#FBF8F2] rounded-3xl p-4 md:p-6 flex flex-col justify-between relative group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-[#EAE3D6] text-left overflow-hidden min-h-0 h-full w-full"
                >
                  <Palette size={60} strokeWidth={1} className="absolute top-4 right-4 md:w-20 md:h-20 text-beige opacity-60 group-hover:scale-110 transition-transform duration-500" />
                  <div className="flex justify-between items-end w-full mt-auto relative z-10 pt-8 md:pt-0">
                    <div className="flex flex-col">
                      <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-muted font-bold mb-1">Proof of Work</span>
                      <span className="text-lg md:text-xl lg:text-2xl font-semibold text-ink">Experience</span>
                    </div>
                    <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-ink text-cream flex items-center justify-center group-hover:scale-110 group-hover:bg-terracotta transition-all shadow-md shrink-0">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </>
  );
}
