import { portfolio } from '../data/portfolio';
import { Code2, ArrowUpRight, TrendingUp, Award, GraduationCap, Cloud, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Experience() {

  return (
    <div className="w-full flex flex-col pt-8 md:pt-16 pb-24 animate-fade-in max-w-7xl mx-auto px-4 md:px-6">
      
      <header className="mb-12">
        <h1 className="text-5xl md:text-7xl lg:text-[80px] font-bold leading-[1.1] text-ink mb-6 tracking-tight">
          Proof of Work
        </h1>
        <p className="text-[15px] md:text-lg text-muted max-w-2xl font-medium">
          A quantitative look at my technical journey, problem-solving capabilities, and continuous learning.
        </p>
      </header>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-auto md:auto-rows-[minmax(180px,auto)]">
        
        {/* Hero Stats Area (Spans full width top) */}
        <div className="md:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div className="bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-6 md:p-8 flex flex-col justify-center hover:shadow-lg transition-shadow">
            <span className="text-[10px] md:text-xs text-muted uppercase tracking-widest font-bold mb-2">Problem Solving</span>
            <div className="text-4xl md:text-5xl font-bold text-terracotta tracking-tight">300+</div>
            <div className="text-sm md:text-base font-semibold text-ink mt-2">DSA Problems</div>
          </div>
          
          <div className="bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-6 md:p-8 flex flex-col justify-center hover:shadow-lg transition-shadow">
            <span className="text-[10px] md:text-xs text-muted uppercase tracking-widest font-bold mb-2">Academics</span>
            <div className="text-4xl md:text-5xl font-bold text-terracotta tracking-tight">9.08</div>
            <div className="text-sm md:text-base font-semibold text-ink mt-2">CGPA</div>
          </div>
          
          <div className="bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-6 md:p-8 flex flex-col justify-center hover:shadow-lg transition-shadow">
            <span className="text-[10px] md:text-xs text-muted uppercase tracking-widest font-bold mb-2">Competitive</span>
            <div className="text-4xl md:text-5xl font-bold text-terracotta tracking-tight">1200+</div>
            <div className="text-sm md:text-base font-semibold text-ink mt-2">Codeforces Max Rating</div>
          </div>
          
          <div className="bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-6 md:p-8 flex flex-col justify-center hover:shadow-lg transition-shadow">
            <span className="text-[10px] md:text-xs text-muted uppercase tracking-widest font-bold mb-2">Hackathon</span>
            <div className="text-4xl md:text-5xl font-bold text-terracotta tracking-tight">Top 5%</div>
            <div className="text-sm md:text-base font-semibold text-ink mt-2">Codeathon</div>
          </div>
        </div>

        {/* Verified Credentials (Large Card) */}
        <div className="md:col-span-8 bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-8 md:p-10 flex flex-col h-full md:row-span-2 hover:shadow-lg transition-shadow group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-border-beige opacity-30 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
            <Award size={120} strokeWidth={1} />
          </div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-8 md:mb-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-ink mb-2">Verified Credentials</h2>
                <p className="text-muted font-medium">Professional certifications and academic achievements.</p>
              </div>
            </div>
            
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 flex-1">
              <li className="flex flex-col gap-4">
                <div className="w-14 h-14 rounded-full bg-cream border border-[#D9CFC0] flex items-center justify-center text-terracotta mb-2">
                  <Award size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-xl font-bold text-ink mb-1">HackWithInfy</div>
                  <div className="text-[11px] uppercase tracking-widest font-bold text-muted">Infosys Certification</div>
                </div>
              </li>
              <li className="flex flex-col gap-4">
                <div className="w-14 h-14 rounded-full bg-cream border border-[#D9CFC0] flex items-center justify-center text-terracotta mb-2">
                  <GraduationCap size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-xl font-bold text-ink mb-1">NPTEL Silver Elite</div>
                  <div className="text-[11px] uppercase tracking-widest font-bold text-muted">Data Structures & Algorithms</div>
                </div>
              </li>
              <li className="flex flex-col gap-4">
                <div className="w-14 h-14 rounded-full bg-cream border border-[#D9CFC0] flex items-center justify-center text-terracotta mb-2">
                  <Cloud size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-xl font-bold text-ink mb-1">OCI Certified</div>
                  <div className="text-[11px] uppercase tracking-widest font-bold text-muted">Oracle Cloud Infrastructure</div>
                </div>
              </li>
            </ul>

            {/* More Credentials Button */}
            <div className="mt-12 flex justify-center md:justify-start">
              <Link to="/credentials" className="px-8 py-4 bg-transparent border border-ink text-ink rounded-full hover:bg-ink hover:text-white transition-colors text-[11px] md:text-xs uppercase tracking-[0.2em] font-bold inline-flex items-center gap-2">
                More Credentials <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Codeforces Card */}
        <div className="md:col-span-4 bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-8 flex flex-col justify-between md:row-span-1 hover:shadow-lg transition-shadow group">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl md:text-2xl font-bold text-ink">Codeforces</h3>
              <TrendingUp size={24} className="text-terracotta" />
            </div>
            <div className="text-4xl font-bold text-terracotta mb-2">Pupil</div>
            <p className="text-sm font-medium text-muted">Current Rank</p>
          </div>
          <div className="mt-8">
            <a href={portfolio.candidate.socials.codeforces} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-bold text-terracotta hover:text-ink transition-colors uppercase tracking-[0.2em]">
              View Profile <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* LeetCode Card */}
        <div className="md:col-span-4 bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-8 flex flex-col justify-between md:row-span-1 hover:shadow-lg transition-shadow group">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl md:text-2xl font-bold text-ink">LeetCode</h3>
              <Code2 size={24} className="text-terracotta" />
            </div>
            <div className="text-4xl font-bold text-terracotta mb-2">Knight</div>
            <p className="text-sm font-medium text-muted">Current Badge</p>
          </div>
          <div className="mt-8">
            <a href="#" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-bold text-terracotta hover:text-ink transition-colors uppercase tracking-[0.2em]">
              View Profile <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Coding Journey Timeline */}
        <div className="md:col-span-6 bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-8 md:p-10 md:row-span-1 hover:shadow-lg transition-shadow h-full">
          <h3 className="text-xl md:text-2xl font-bold text-ink mb-10">Academic & Technical Journey</h3>
          <div className="relative border-l-2 border-[#D9CFC0] ml-2 space-y-10 pb-4">
            
            <div className="relative pl-8">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-terracotta ring-4 ring-cream-alt" />
              <div className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-muted mb-2">2027 (Expected)</div>
              <div className="text-lg font-bold text-ink">B.Tech IT Graduation</div>
            </div>
            
            <div className="relative pl-8">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#D9CFC0] ring-4 ring-cream-alt" />
              <div className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-muted mb-2">2024</div>
              <div className="text-lg font-bold text-ink mb-2">Full Stack & Competitive Programming</div>
              <p className="text-sm font-medium text-muted">Focus on advanced DSA and building scalable applications like VeriStream.</p>
            </div>
            
            <div className="relative pl-8">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#D9CFC0] ring-4 ring-cream-alt" />
              <div className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-muted mb-2">2023</div>
              <div className="text-lg font-bold text-ink">Started B.Tech Journey</div>
            </div>

          </div>
        </div>

        {/* Project Impact Link */}
        <div className="md:col-span-6 bg-[#E5DACB] border border-[#D9CFC0] rounded-[32px] p-8 md:p-12 flex flex-col justify-center items-center text-center shadow-inner group overflow-hidden relative min-h-[300px]">
          <Rocket size={160} strokeWidth={1} className="absolute -bottom-10 -right-10 text-[#C1B29E] opacity-40 group-hover:-translate-y-8 group-hover:translate-x-8 transition-transform duration-700 pointer-events-none" />
          <div className="relative z-10 flex flex-col items-center">
            <h3 className="text-3xl md:text-4xl font-bold text-[#8A4A24] mb-4">See It In Action</h3>
            <p className="text-sm md:text-base font-medium text-[#A0988F] mb-8 max-w-sm">
              Numbers only tell half the story. See how these skills translate into real-world applications like VeriStream and Cook With Me.
            </p>
            <Link to="/projects" className="px-8 py-4 bg-terracotta text-white rounded-full hover:bg-ink transition-colors text-[11px] md:text-xs uppercase tracking-[0.2em] font-bold shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              View Projects
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
