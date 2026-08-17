import { ArrowRight, BrainCircuit, Server, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

const skillCategories = [
  {
    title: "Backend & Database",
    icon: Server,
    skills: ["FastAPI", "Express.js", "PostgreSQL", "MongoDB", "Pinecone"]
  },
  {
    title: "Languages",
    icon: Terminal,
    skills: ["Python", "C/C++", "JavaScript", "SQL"]
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: ["LangGraph", "GenAI", "YOLOv8", "OpenAI Whisper"]
  },
  {
    title: "Cloud & Tools",
    icon: Cloud,
    skills: ["AWS", "Docker", "Git", "Postman", "Linux"]
  }
];

// Let's adjust imports and icons
import { Cloud } from 'lucide-react';

import AnimatedHeading from '../components/AnimatedHeading';

import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

export default function SkillsHighlight() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, x: -50 },
    show: { 
      opacity: 1, 
      x: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section className="py-24 border-t border-border-beige w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-terracotta font-bold mb-4 block">
              Technical Arsenal
            </span>
            <AnimatedHeading text="Core Skills" className="text-4xl md:text-6xl font-semibold leading-tight text-ink tracking-tight" />
          </div>
          <Link 
            to="/skills" 
            className="inline-flex items-center gap-2 text-[11px] md:text-xs font-bold text-ink hover:text-terracotta transition-colors uppercase tracking-[0.2em] group"
          >
            View All Skills <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div 
              variants={item}
              key={index} 
              className="bg-[#FBF8F2] border border-[#EAE3D6] rounded-[32px] p-8 flex flex-col h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-cream border border-[#D9CFC0] flex items-center justify-center text-terracotta mb-6 group-hover:scale-110 transition-transform">
                <category.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-ink mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span 
                    key={idx} 
                    className="text-xs font-semibold text-ink bg-cream border border-[#D9CFC0] px-3 py-1.5 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
