import { useParams, Navigate, Link } from 'react-router-dom';
import { portfolio } from '../data/portfolio';
import { ArrowLeft, ArrowUpRight, Download, Search, Database, CheckCircle2, Box, Cpu, Network } from 'lucide-react';

export default function ProjectDetail() {
  const { projectId } = useParams();
  const project = portfolio.projects.find(p => p.id === projectId);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  // Icons for architecture flow
  const getIcon = (index: number) => {
    const icons = [Download, Search, Database, CheckCircle2, Box, Cpu, Network];
    const Icon = icons[index % icons.length];
    return <Icon size={18} />;
  };

  return (
    <div className="flex flex-col gap-24 pt-8 animate-fade-in">
      {/* Hero Section */}
      <section className="flex flex-col gap-6 max-w-4xl">
        <div className="mb-4">
          <Link to="/projects" className="inline-flex items-center gap-2 text-metadata text-muted hover:text-ink transition-colors">
            <ArrowLeft size={16} /> BACK TO PROJECTS
          </Link>
        </div>
        
        <h1 className="text-5xl md:text-[72px] leading-tight font-semibold text-ink tracking-tight">
          {project.title}
        </h1>
        <p className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-4">
          {project.technologies.map(tech => (
            <span key={tech} className="px-4 py-1.5 bg-beige border border-border-beige rounded-full text-xs font-semibold text-muted uppercase tracking-widest">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Problem & Solution / Overview & Impact Bento */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-cream border border-border-beige rounded-2xl p-8 md:p-12 flex flex-col gap-6">
          <h2 className="text-3xl font-semibold text-ink">Overview & Contributions</h2>
          <p className="text-body text-ink font-medium">
            {project.subtitle}
          </p>
          <div className="text-body text-muted space-y-4">
            <ul className="space-y-3">
               {project.bullets?.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-terracotta mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-terracotta" /> 
                    <span>{b}</span>
                  </li>
               ))}
            </ul>
          </div>
          
          <div className="mt-auto pt-8">
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-metadata text-terracotta hover:text-ink transition-colors">
              VIEW REPOSITORY <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        
        <div className="bg-cream border border-border-beige rounded-2xl p-8 md:p-12 flex flex-col gap-8">
          <h2 className="text-3xl font-semibold text-ink">Key Metrics</h2>
          <p className="text-body text-muted">Measurable outcomes and technical achievements from this project.</p>
          
          <div className="grid grid-cols-2 gap-y-10 gap-x-6 mt-4">
            {project.metrics?.map((m, i) => (
              <div key={i} className="border-l-2 border-terracotta/30 pl-5">
                <p className="text-4xl font-bold text-ink mb-2 tracking-tight">{m.value}</p>
                <p className="text-xs uppercase tracking-widest text-muted font-medium leading-snug">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Flow (if available) */}
      {project.architecture && project.architecture.length > 0 && (
        <section className="flex flex-col gap-8 mb-12">
          <h2 className="text-3xl font-semibold text-ink">Pipeline Architecture</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.architecture.map((node, idx) => (
              <div key={idx} className="bg-cream border border-border-beige rounded-2xl p-6 relative hover:bg-beige transition-colors">
                <div className="w-10 h-10 rounded-full bg-beige-alt border border-border-beige flex items-center justify-center mb-5 text-terracotta">
                  {getIcon(idx)}
                </div>
                <h3 className="font-semibold text-ink mb-2 capitalize text-lg tracking-tight">
                  {node.toLowerCase().replace(/_/g, ' ')}
                </h3>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
