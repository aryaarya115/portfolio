import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedHeading from '../components/AnimatedHeading';

export default function FeaturedProjects() {
  const p1 = portfolio.projects[0];
  const p2 = portfolio.projects[1];
  const p3 = portfolio.projects[2];

  const images = {
    veristream: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3zpFYaYcgjK8c924h7l-z-wnZQa1ou0g-wD-exF3gl3PvbvRsOHQ8SHUemt2WEkv6YOLf1JfOEQcV6fV7NjXwvxq5n7Ezr4StBjixkK2AbQ8pWl9wyCz4lIPRha8XYNQqnaEiUZTNtk4BLa28jE6KL3-Qr8_O0SdepsZLtdf_Kxdu9mordRPXBMpyIHJ9bNjioOmbLNrqEg8Oucs2dNzausIKzCcPVW8Cbn9Bziyuo8CQ8eG8a-NG",
    cook: "https://lh3.googleusercontent.com/aida-public/AB6AXuApEDnOtc3sDhRVwM1JJhb4RVBwmgosmsSwXvTxYz8E3mLi0g7hB08nY000QZ0LCodul7t2vNdr2DAyVGfUBz33z2ILWF6NMX6vfu90XFF3v5043-eheWhDss8ozBmSGeRC5DTAu2ENYEmmICPPNGxORISTCwKymUrBcfT2saqg6dARMMmmBwLH0sBJIzEgcPUqnhKbOhXTzYprRrMwKHdOLCfb5_4JM7xk6hdOZd5loWq7rrr-_nZy",
    expense: "https://lh3.googleusercontent.com/aida-public/AB6AXuDYbRw5VY8RLOZrazoY0WGMN8ClBIDyeoIlgurdrQ061TI1O9hVLW2YeWSv3kJNO8jheF1ohz073TCRbyULSUnaSJaZilTMNAkAhFeReMbM68tHVmyvlrGbGd-8r_Ky48U36q8hcXKRWqOxZNxEEY5V-Ie0HI72W79-kopE8Lfw_j7e7LTtiTWiD6bnvQiTS58byiWTYMP-t4BZfpqBRIK7XfUwqgTucGgcc97oAE1VjgGH9GTkcqWb"
  };

  return (
    <section id="work" className="py-24 border-t border-border-beige mt-12 bg-beige/40">
      {/* Header Section */}
      <header className="mb-12">
        <AnimatedHeading text="FEATURED WORK" className="text-4xl md:text-5xl font-semibold text-ink mb-4" />
        <p className="text-body max-w-2xl">A collection of AI, GenAI, backend and full-stack systems I've built.</p>
      </header>

      {/* Bento Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 overflow-hidden">
        {/* Featured Project 1 (Full Width/Large) - Bottom up */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="col-span-1 md:col-span-12"
        >
          <Link to={`/projects/${p1.id}`} className="group block bg-cream border border-border-beige rounded-2xl overflow-hidden transition-colors duration-300 hover:bg-beige cursor-pointer h-full">
            <div className="flex flex-col md:flex-row h-full">
              {/* Content Area */}
              <div className="p-8 md:p-12 flex flex-col justify-between md:w-1/2 order-2 md:order-1 border-t md:border-t-0 md:border-r border-border-beige">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-metadata text-muted">Project 01</span>
                    <ArrowUpRight className="text-terracotta transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={24} />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-semibold text-ink mb-4">{p1.title}</h3>
                  <p className="text-body mb-8">{p1.description}</p>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {p1.metrics?.slice(0, 2).map(m => (
                      <div key={m.label} className="border-l-2 border-terracotta/30 pl-4">
                        <p className="text-2xl font-bold text-ink mb-1">{m.value}</p>
                        <p className="text-[11px] uppercase tracking-wider text-muted font-medium">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags & Links */}
                <div className="flex flex-col gap-6 mt-8">
                  <div className="flex flex-wrap gap-2">
                    {p1.technologies.slice(0, 4).map(tech => (
                      <span key={tech} className="bg-beige px-3 py-1 rounded-full text-xs font-medium text-ink border border-border-beige/50">{tech}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 border-t border-border-beige pt-4">
                    <span className="text-metadata text-terracotta flex items-center gap-1 group-hover:text-ink transition-colors">
                      Read Case Study <ChevronRight size={14} />
                    </span>
                    <span className="w-[1px] h-4 bg-border-beige"></span>
                    <span className="text-metadata text-muted hover:text-ink transition-colors">GitHub</span>
                  </div>
                </div>
              </div>

              {/* Image Area */}
              <div className="md:w-1/2 order-1 md:order-2 bg-cream-alt min-h-[300px] md:min-h-full p-8 flex items-center justify-center">
                <div className="w-full h-full relative rounded border border-border-beige overflow-hidden shadow-sm">
                  <img className="absolute inset-0 w-full h-full object-cover" src={images.veristream} alt={p1.title} />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Medium Card 1 (Cook With Me) - From Left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="col-span-1 md:col-span-6"
        >
          <Link to={`/projects/${p2.id}`} className="group bg-cream border border-border-beige rounded-2xl flex flex-col overflow-hidden transition-colors duration-300 hover:bg-beige cursor-pointer h-full">
            <div className="h-64 bg-cream-alt p-6 border-b border-border-beige relative">
              <img className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" src={images.cook} alt={p2.title} />
            </div>
            <div className="p-8 flex flex-col flex-grow justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-metadata text-muted">Project 02</span>
                  <ArrowUpRight className="text-terracotta transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
                </div>
                <h3 className="text-2xl font-semibold text-ink mb-2">{p2.title}</h3>
                <p className="text-body text-muted mb-6">{p2.description}</p>
                
                {/* Metrics */}
                {p2.metrics && p2.metrics[0] && (
                  <div className="mb-6">
                    <p className="text-[15px] text-terracotta font-semibold">{p2.metrics[0].value} {p2.metrics[0].label}</p>
                  </div>
                )}
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p2.technologies.slice(0, 3).map(tech => (
                    <span key={tech} className="bg-beige px-3 py-1 rounded-full text-xs font-medium text-ink border border-border-beige/50">{tech}</span>
                  ))}
                </div>
                <div className="flex items-center gap-4 border-t border-border-beige pt-4">
                  <span className="text-metadata text-terracotta group-hover:text-ink transition-colors">Case Study</span>
                  <span className="w-[1px] h-4 bg-border-beige"></span>
                  <span className="text-metadata text-muted hover:text-ink transition-colors">GitHub</span>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Medium Card 2 (Expense Checker) - From Right */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="col-span-1 md:col-span-6"
        >
          <Link to={`/projects/${p3.id}`} className="group bg-cream border border-border-beige rounded-2xl flex flex-col overflow-hidden transition-colors duration-300 hover:bg-beige cursor-pointer h-full">
            <div className="h-64 bg-cream-alt p-6 border-b border-border-beige relative">
              <img className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" src={images.expense} alt={p3.title} />
            </div>
            <div className="p-8 flex flex-col flex-grow justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-metadata text-muted">Project 03</span>
                  <ArrowUpRight className="text-terracotta transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
                </div>
                <h3 className="text-2xl font-semibold text-ink mb-2">{p3.title}</h3>
                <p className="text-body text-muted mb-6">{p3.description}</p>
                
                {/* Metrics */}
                {p3.metrics && p3.metrics[0] && (
                  <div className="mb-6">
                    <p className="text-[15px] text-terracotta font-semibold">{p3.metrics[0].value} {p3.metrics[0].label}</p>
                  </div>
                )}
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p3.technologies.slice(0, 3).map(tech => (
                    <span key={tech} className="bg-beige px-3 py-1 rounded-full text-xs font-medium text-ink border border-border-beige/50">{tech}</span>
                  ))}
                </div>
                <div className="flex items-center gap-4 border-t border-border-beige pt-4">
                  <span className="text-metadata text-terracotta group-hover:text-ink transition-colors">Case Study</span>
                  <span className="w-[1px] h-4 bg-border-beige"></span>
                  <span className="text-metadata text-muted hover:text-ink transition-colors">GitHub</span>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>

      <div className="mt-12 text-center">
        <Link to="/projects" className="btn-secondary">
          View All Projects <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
