import Hero from '../sections/Hero';
import RecruiterSnapshot from '../sections/RecruiterSnapshot';
import FeaturedProjects from '../sections/FeaturedProjects';
import ContactCTA from '../sections/ContactCTA';

import SkillsHighlight from '../sections/SkillsHighlight';
import ProofOfWorkHighlight from '../sections/ProofOfWorkHighlight';

export default function Home() {
  return (
    <div className="flex flex-col gap-12">
      <Hero />
      <RecruiterSnapshot />
      <SkillsHighlight />
      <FeaturedProjects />
      <ProofOfWorkHighlight />
      <ContactCTA />
    </div>
  );
}
