import AnimatedHeading from '../components/AnimatedHeading';

export default function RecruiterSnapshot() {
  const stats = [
    { value: "9.08", label: "CGPA" },
    { value: "300+", label: "DSA Problems" },
    { value: "1200+", label: "Codeforces Max Rating" },
    { value: "TOP 5%", label: "Codeathon" },
    { value: "3", label: "Major Engineering Projects" },
    { value: "INFOSYS", label: "HackWithInfy Opportunity" }
  ];

  return (
    <section className="py-24 border-t border-border-beige bg-cream-alt">
      <AnimatedHeading text="AT A GLANCE" className="text-3xl md:text-5xl font-semibold mb-12" />
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col gap-2">
            <span className="text-4xl md:text-5xl font-bold text-terracotta tracking-tight">{stat.value}</span>
            <span className="text-metadata text-ink">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
