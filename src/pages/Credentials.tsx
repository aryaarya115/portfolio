import { ArrowUpRight, Award, Cloud, GraduationCap } from 'lucide-react';

// Ideally, we'd add verification links to portfolio.ts, but for now we'll map them here or use placeholders.
const credentialsData = [
  {
    id: 'hackwithinfy',
    title: 'HackWithInfy',
    organization: 'Infosys',
    description: 'Secured an Infosys internship via HackWithInfy. This certification recognizes problem-solving and algorithmic thinking at a competitive level.',
    icon: Award,
    link: '#' // Replace with actual verification link
  },
  {
    id: 'nptel-dsa',
    title: 'NPTEL Silver Elite',
    organization: 'IIT Kharagpur',
    description: 'Completed Data Structures & Algorithms course with Elite + Silver certification. Demonstrates strong foundational knowledge in DSA.',
    icon: GraduationCap,
    link: '#' // Replace with actual verification link
  },
  {
    id: 'oci',
    title: 'OCI Certified',
    organization: 'Oracle',
    description: 'Oracle Cloud Infrastructure Data Science Professional. Validation of expertise in deploying and managing ML models on OCI.',
    icon: Cloud,
    link: '#' // Replace with actual verification link
  },
  {
    id: 'nptel-iot',
    title: 'Introduction to IoT (Elite + Gold)',
    organization: 'NPTEL',
    description: 'Achieved 96/100 in the Elite + Gold category for IoT, demonstrating strong understanding of hardware-software integration and sensors.',
    icon: GraduationCap,
    link: '#' // Replace with actual verification link
  }
];

export default function Credentials() {
  return (
    <div className="w-full flex flex-col pt-8 md:pt-16 pb-24 animate-fade-in max-w-7xl mx-auto px-4 md:px-6">
      
      <header className="mb-16 text-center md:text-left">
        <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] text-ink mb-6 tracking-tight">
          All Credentials
        </h1>
        <p className="text-[15px] md:text-lg text-muted max-w-2xl font-medium mx-auto md:mx-0">
          A comprehensive collection of my professional certifications, academic achievements, and verified skill badges.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {credentialsData.map((cred) => (
          <div key={cred.id} className="bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-8 flex flex-col h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-16 h-16 rounded-full bg-cream border border-[#D9CFC0] flex items-center justify-center text-terracotta mb-6 group-hover:scale-110 transition-transform">
              <cred.icon size={32} strokeWidth={1.5} />
            </div>
            
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-ink mb-2">{cred.title}</h3>
              <div className="text-xs uppercase tracking-widest font-bold text-terracotta mb-4">{cred.organization}</div>
              <p className="text-sm font-medium text-muted leading-relaxed mb-8">
                {cred.description}
              </p>
            </div>
            
            <div className="mt-auto pt-6 border-t border-[#D9CFC0]">
              <a 
                href={cred.link}
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-2 text-xs font-bold text-ink hover:text-terracotta transition-colors uppercase tracking-[0.2em]"
              >
                Verify Credential <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
