import { portfolio } from '../data/portfolio';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div id="about" className="max-w-3xl flex flex-col gap-12 pt-12">
      <section>
        <h1 className="text-4xl md:text-[64px] font-semibold leading-tight text-ink mb-8 tracking-tight">
          THE ENGINEER
        </h1>
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="flex-1 flex flex-col gap-6">
            <p className="text-body text-ink font-medium text-lg">
              {portfolio.candidate.about}
            </p>
            <p className="text-body">
              Currently pursuing my B.Tech in Computer Science & Engineering (AI & ML) at VIT Bhopal University. 
              My engineering philosophy focuses on building robust backend systems that power intelligent, context-aware AI applications. 
              I believe in strong fundamentals, clean architectures, and measurable results.
            </p>
            <div className="mt-4">
              <Link to="/contact" className="px-8 py-3 bg-terracotta text-white rounded-full hover:bg-ink transition-colors text-[11px] md:text-xs uppercase tracking-[0.2em] font-bold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 inline-flex items-center gap-2">
                Contact Me <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-12 border-t border-border-beige">
        <h2 className="text-2xl font-semibold mb-8">EDUCATION</h2>
        <div className="flex flex-col gap-8">
          {portfolio.education.map((edu, i) => (
            <div key={i} className="flex flex-col md:flex-row justify-between gap-2 md:gap-8 border-b border-border-beige pb-6 last:border-0">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-ink">{edu.institution}</h3>
                <p className="text-body">{edu.degree}</p>
              </div>
              <div className="flex flex-col md:text-right">
                <span className="text-ink font-medium">{edu.score}</span>
                <span className="text-muted">{edu.period}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
