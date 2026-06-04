"use client";

import { motion } from "framer-motion";

interface StaggeredTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function StaggeredText({ text, className = "", delay = 0 }: StaggeredTextProps) {
  // Split the text into paragraphs by newline
  const paragraphs = text.split("\n");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05, // slightly faster stagering for better long-form reading pacing
        delayChildren: delay,
      }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <div className="space-y-6 w-full">
      {paragraphs.map((paragraph, pIdx) => {
        // Render spacing for empty paragraphs
        if (!paragraph.trim()) {
          return <div key={pIdx} className="h-4" />;
        }

        const words = paragraph.split(" ");

        return (
          <motion.p
            key={pIdx}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            className={`flex flex-wrap ${className}`}
          >
            {words.map((word, wIdx) => (
              <span key={wIdx} className="overflow-hidden pb-1.5 inline-block">
                <motion.span 
                  variants={wordVariants}
                  className="inline-block mr-[0.25em]"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.p>
        );
      })}
    </div>
  );
}
