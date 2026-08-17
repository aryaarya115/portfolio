import { Link } from 'react-router-dom';
import { portfolio } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="py-12 md:py-20 mt-auto bg-[#171d29] text-cream border-t border-[#171d29]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-cream uppercase tracking-wider">{portfolio.candidate.name}</h2>
          <p className="text-metadata text-terracotta">{portfolio.candidate.role}</p>
        </div>
        
        <div className="flex flex-col gap-4">
          <h3 className="text-metadata text-cream font-semibold">Explore</h3>
          <ul className="flex flex-col gap-3">
            <li><Link to="/projects" className="text-cream/70 hover:text-terracotta transition-colors">Work</Link></li>
            <li><Link to="/about" className="text-cream/70 hover:text-terracotta transition-colors">About</Link></li>
            <li><Link to="/skills" className="text-cream/70 hover:text-terracotta transition-colors">Skills</Link></li>
            <li><Link to="/experience" className="text-cream/70 hover:text-terracotta transition-colors">Experience</Link></li>
            <li><Link to="/contact" className="text-cream/70 hover:text-terracotta transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-metadata text-cream font-semibold">Connect</h3>
          <ul className="flex flex-col gap-3">
            <li><a href={portfolio.candidate.socials.github} target="_blank" rel="noreferrer" className="text-cream/70 hover:text-cream transition-colors">GitHub</a></li>
            <li><a href={portfolio.candidate.socials.linkedin} target="_blank" rel="noreferrer" className="text-cream/70 hover:text-cream transition-colors">LinkedIn</a></li>
            <li><a href={`mailto:${portfolio.candidate.email}`} className="text-cream/70 hover:text-cream transition-colors">Email</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
