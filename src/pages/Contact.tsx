import { portfolio } from '../data/portfolio';
import { Mail, BarChart2 } from 'lucide-react';

export default function Contact() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="contact" className="w-full flex flex-col justify-center min-h-[85vh] py-16 md:py-24 px-4 relative animate-fade-in max-w-7xl mx-auto">
      
      {/* Scroll to Top Button */}
      <button 
        onClick={scrollToTop}
        className="hidden xl:flex absolute right-4 md:right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-ink items-center justify-center text-ink hover:bg-ink hover:text-cream transition-colors focus:outline-none focus:ring-2 focus:ring-terracotta focus:ring-offset-2 focus:ring-offset-cream"
        aria-label="Scroll to top"
      >
        <span className="w-1.5 h-1.5 bg-current rounded-full" />
      </button>

      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 w-full">
        
        {/* Left Side: Title & Socials */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] text-muted font-bold mb-8 block">
              Let's Collaborate
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-[80px] font-semibold leading-[1.1] text-ink mb-6 tracking-tight">
              Let's build <br className="hidden lg:block"/> something <br className="hidden lg:block"/>
              <span className="font-serif italic text-[#788697] font-normal">worth shipping.</span>
            </h1>
            <p className="text-[15px] md:text-base text-muted max-w-md font-medium">
              Open to full-time roles, internships and freelance collaborations for 2026.
            </p>
          </div>
          
          {/* Social Icons Row */}
          <div className="flex flex-wrap items-center gap-4 md:gap-6 mt-12 lg:mt-24">
            <a href={`mailto:${portfolio.candidate.email}`} aria-label="Email" className="w-14 h-14 rounded-full border border-[#D9CFC0] flex items-center justify-center text-ink hover:bg-ink hover:text-cream transition-all hover:scale-105 hover:shadow-lg hover:border-ink">
              <Mail size={22} strokeWidth={1.5} />
            </a>
            <a href={portfolio.candidate.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="w-14 h-14 rounded-full border border-[#D9CFC0] flex items-center justify-center text-ink hover:bg-ink hover:text-cream transition-all hover:scale-105 hover:shadow-lg hover:border-ink">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
            <a href={portfolio.candidate.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-14 h-14 rounded-full border border-[#D9CFC0] flex items-center justify-center text-ink hover:bg-ink hover:text-cream transition-all hover:scale-105 hover:shadow-lg hover:border-ink">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            {/* Using BarChart2 for Codeforces as it resembles their logo */}
            <a href={portfolio.candidate.socials.codeforces} target="_blank" rel="noreferrer" aria-label="Codeforces" className="w-14 h-14 rounded-full border border-[#D9CFC0] flex items-center justify-center text-ink hover:bg-ink hover:text-cream transition-all hover:scale-105 hover:shadow-lg hover:border-ink">
              <BarChart2 size={22} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="flex-1 w-full max-w-xl flex flex-col justify-center">
          <form className="w-full flex flex-col gap-10 md:gap-14 bg-[#FBF8F2] lg:bg-transparent p-8 md:p-12 lg:p-0 rounded-3xl border border-[#EAE3D6] lg:border-none shadow-sm lg:shadow-none" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-12">
              {/* Name Input */}
              <div className="flex flex-col gap-3 group relative">
                <label htmlFor="name" className="text-[11px] uppercase tracking-[0.2em] font-bold text-muted">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="bg-transparent border-b border-[#D9CFC0] focus:border-ink transition-colors pb-3 outline-none text-ink placeholder:text-[#A0988F] text-sm md:text-base" 
                  placeholder="Your name" 
                />
              </div>
              {/* Email Input */}
              <div className="flex flex-col gap-3 group relative">
                <label htmlFor="email" className="text-[11px] uppercase tracking-[0.2em] font-bold text-muted">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="bg-transparent border-b border-[#D9CFC0] focus:border-ink transition-colors pb-3 outline-none text-ink placeholder:text-[#A0988F] text-sm md:text-base" 
                  placeholder="you@email.com" 
                />
              </div>
            </div>

            {/* Message Input */}
            <div className="flex flex-col gap-3 group relative">
              <label htmlFor="message" className="text-[11px] uppercase tracking-[0.2em] font-bold text-muted">Message</label>
              <input 
                type="text"
                id="message" 
                className="bg-transparent border-b border-[#D9CFC0] focus:border-ink transition-colors pb-3 outline-none text-ink placeholder:text-[#A0988F] text-sm md:text-base w-full" 
                placeholder="Tell me about the project or role..."
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-start mt-4">
              <button type="submit" className="px-10 py-4 md:px-12 md:py-4 bg-[#1B1E23] text-white text-[11px] md:text-xs uppercase tracking-[0.2em] font-bold rounded-full hover:bg-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream focus-visible:ring-terracotta shadow-md hover:shadow-lg transform hover:-translate-y-0.5 w-full sm:w-auto text-center">
                Send Message
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
