import { portfolio } from '../data/portfolio';
import { BrainCircuit, Code2, Server, Database, Monitor, Cloud, BookOpen } from 'lucide-react';

export default function Skills() {
  const categoryConfig: Record<string, { span: string, icon: any }> = {
    "AI / ML": { span: "col-span-1 md:col-span-8", icon: BrainCircuit },
    "LANGUAGES": { span: "col-span-1 md:col-span-4", icon: Code2 },
    "BACKEND & SYSTEMS": { span: "col-span-1 md:col-span-4", icon: Server },
    "DATABASES": { span: "col-span-1 md:col-span-4", icon: Database },
    "FRONTEND": { span: "col-span-1 md:col-span-4", icon: Monitor },
    "CLOUD & TOOLS": { span: "col-span-1 md:col-span-6", icon: Cloud },
    "CS FUNDAMENTALS": { span: "col-span-1 md:col-span-6", icon: BookOpen }
  };

  return (
    <div className="w-full flex flex-col gap-16 pt-8 animate-fade-in">
      {/* Page Header */}
      <header className="mb-8 max-w-3xl">
        <h1 className="text-5xl md:text-[72px] font-semibold leading-tight text-ink mb-6 tracking-tight">
          Technical Expertise.
        </h1>
        <p className="text-lg md:text-xl text-muted leading-relaxed">
          A curated overview of the tools, languages, and frameworks I leverage to architect and build resilient, scalable systems. Emphasis is placed on modern AI integration and robust backend infrastructure.
        </p>
      </header>

      {/* Bento Grid Structure */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-min mb-24">
        {portfolio.skills.map((skillGroup, i) => {
          const config = categoryConfig[skillGroup.category] || { span: "col-span-1 md:col-span-4", icon: Code2 };
          const Icon = config.icon;
          
          return (
            <article 
              key={i} 
              className={`${config.span} bg-[#FBF8F2] border border-[#EAE3D6] rounded-2xl p-8 md:p-10 flex flex-col justify-between group hover:bg-[#E5DACB] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 min-h-[250px]`}
            >
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-ink mb-4 flex items-center gap-3">
                  <Icon className="text-terracotta" size={28} strokeWidth={1.5} />
                  <span className="capitalize tracking-tight">{skillGroup.category.toLowerCase().replace(/ & /g, ' & ')}</span>
                </h2>
                <p className="text-body text-muted leading-relaxed font-medium">
                  {skillGroup.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {skillGroup.items.map((skill, j) => (
                  <span 
                    key={j} 
                    className="bg-[#FDFBF7] border border-[#EAE3D6] group-hover:border-[#D9CFC0] rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest text-muted group-hover:text-ink transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
