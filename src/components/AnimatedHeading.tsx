import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface AnimatedHeadingProps {
  text: string;
  className?: string;
}

export default function AnimatedHeading({ text, className = '' }: AnimatedHeadingProps) {

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 },
    },
  };

  const childVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h2
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {text.split('\n').map((line, lineIndex) => (
        <span key={`line-${lineIndex}`} className="block">
          {line.split(' ').map((word, wordIndex) => (
            <span key={`word-${wordIndex}`} className="inline-block whitespace-nowrap mr-[0.25em]">
              {Array.from(word).map((char, charIndex) => (
                <motion.span
                  key={`${lineIndex}-${wordIndex}-${charIndex}`}
                  variants={childVariants}
                  style={{ display: 'inline-block' }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </span>
      ))}
    </motion.h2>
  );
}
