import { portfolio } from '../data/portfolio';
import { ArrowRight, GitBranch, ExternalLink } from 'lucide-react';

export default function Projects() {
  return (
    <div className="max-w-5xl flex flex-col gap-16">
      <section>
        <h1 className="text-4xl md:text-[64px] font-semibold leading-tight text-ink mb-6 tracking-tight">
          ALL WORK
        </h1>
        <p className="text-body max-w-2xl">
          A complete index of my projects spanning GenAI, backend systems, and full-stack applications.
        </p>
      </section>

      <section className="flex flex-col gap-12">
        {portfolio.projects.map((project, index) => (
          <div key={project.id} className="bento-card relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-terracotta transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
            
            <div className="flex flex-col gap-8">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="text-metadata text-terracotta mb-2">PROJECT {String(index + 1).padStart(2, '0')} · {project.period}</div>
                  <h2 className="text-2xl md:text-3xl font-semibold text-ink mb-2">{project.title}</h2>
                  <p className="text-body font-medium text-ink">{project.subtitle}</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <a href={project.githubUrl} className="p-2 border border-border-beige rounded-full hover:bg-cream-alt text-ink transition-colors" aria-label="GitHub">
                    <GitBranch size={20} />
                  </a>
                  <a href={project.demoUrl} className="p-2 border border-border-beige rounded-full hover:bg-cream-alt text-ink transition-colors" aria-label="Live Demo">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              
              <p className="text-body max-w-3xl">{project.description}</p>
              
              {project.bullets && (
                <ul className="list-disc list-outside ml-5 text-body flex flex-col gap-2 max-w-4xl">
                  {project.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
              
              {project.metrics && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y border-border-beige mt-4">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <span className="text-2xl font-bold text-terracotta">{metric.value}</span>
                      <span className="text-xs uppercase tracking-wider font-medium text-muted">{metric.label}</span>
                    </div>
                  ))}
                </div>
              )}
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mt-2">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-cream-alt border border-border-beige rounded-full text-xs font-medium text-ink">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a href={`/projects/${project.id}`} className="btn-secondary whitespace-nowrap text-sm px-4 py-2">
                  View Case Study <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
