import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import BentoNavigation from './BentoNavigation';
import { Home } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isHovered, setIsHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.header 
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 w-full z-40 px-4 py-4 md:px-6 lg:px-12 bg-cream/80 backdrop-blur-md border-b border-border-beige/50 pointer-events-auto transition-colors shadow-sm"
    >
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
        {/* Left Side: Name / Home Link */}
        <div className="relative z-50">
          {isHome ? (
            <button 
              onClick={scrollToTop}
              className="px-4 py-2 font-medium text-ink tracking-wide cursor-pointer focus:outline-none"
            >
              KAPIL KUMAR ARYA
            </button>
          ) : (
            <Link 
              to="/"
              className="block relative w-[220px] h-10 perspective-1000 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-full"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onFocus={() => setIsHovered(true)}
              onBlur={() => setIsHovered(false)}
              aria-label="Return to homepage"
            >
              {/* Desktop 3D Flip */}
              <div 
                className="hidden md:block w-full h-full relative preserve-3d transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
                style={{ transform: isHovered ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
              >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden flex items-center justify-center bg-cream-alt/90 border border-border-beige backdrop-blur-sm px-4 rounded-full shadow-sm text-ink font-medium tracking-wide transition-colors group-hover:border-border-beige/80">
                  KAPIL KUMAR ARYA
                </div>
                
                {/* Back */}
                <div 
                  className="absolute inset-0 backface-hidden flex items-center justify-center bg-beige border border-border-beige rounded-full shadow-sm text-ink font-medium tracking-wide"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <Home size={16} className="mr-2 text-terracotta" /> HOME
                </div>
              </div>
              
              {/* Mobile Fallback */}
              <div className="md:hidden flex items-center justify-center w-[180px] h-full bg-cream-alt/90 border border-border-beige backdrop-blur-sm px-4 rounded-full shadow-sm text-ink font-medium tracking-wide">
                KAPIL <Home size={14} className="ml-2 text-terracotta" />
              </div>
            </Link>
          )}
        </div>

        {/* Right Side: Bento Trigger handles its own modal */}
        <div className="relative z-50 pointer-events-auto">
          <BentoNavigation />
        </div>
      </div>
    </motion.header>
  );
}
