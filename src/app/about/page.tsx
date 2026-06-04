"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const timelineEvents = [
  {
    year: "2018",
    title: "The First Stroke",
    description: "Began focusing on abstract paintings as a medium to express silent interpretations and fleeting thoughts.",
  },
  {
    year: "2021",
    title: "Into the Studio",
    description: "Established a private studio focused on large-scale acrylic canvas works exploring texture and minimal color palettes.",
  },
  {
    year: "2024",
    title: "Reflective Gallery Launch",
    description: "Conceived the idea of a digital journal where every artwork is tied to a specific thought and narrative.",
  },
  {
    year: "2026",
    title: "Looking Ahead",
    description: "Preparing for a private studio viewing collection showcasing 'Echoes of Time' and upcoming canvas experiments.",
  },
];

export default function About() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <>
      <Header />

      <main className="flex-1 bg-bg-primary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          
          {/* Title Banner */}
          <div className="border-b border-border-subtle pb-10 text-center md:text-left">
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-serif text-3xl font-light tracking-wide text-text-primary sm:text-4xl md:text-5xl"
            >
              Meenaja Morris
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-3 font-sans text-xs tracking-[0.2em] uppercase text-text-secondary"
            >
              Thoughts. Stories. Paintings.
            </motion.p>
          </div>

          {/* Main Content Grid */}
          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            
            <div className="lg:col-span-5">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="relative aspect-3/4 w-full overflow-hidden bg-bg-secondary border border-border-subtle group cursor-pointer"
                onClick={() => {}}
              >
                <Image
                  src="/images/artist-portrait.jpg"
                  alt="Portrait of artist Meenaja Morris"
                  fill
                  className="object-cover filter grayscale contrast-105 transition-all duration-[2000ms] group-hover:scale-105 group-hover:grayscale-0 active:scale-105 active:grayscale-0"
                  priority
                />
              </motion.div>
            </div>

            {/* Right Side: Narrative */}
            <div className="space-y-12 lg:col-span-7 lg:pl-8">
              {/* The Story */}
              <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="space-y-6 text-sm text-text-secondary leading-relaxed max-w-[65ch]"
              >
                <h2 className="font-serif text-xl tracking-wider text-text-primary">
                  The Journey
                </h2>
                <p>
                  Art has never been about replicating what is visible. To me, it is a canvas of silent conversations, an outlet for thoughts that cannot find a home in spoken language. Every brush stroke is an invitation to pause, reflect, and find a connection in the quiet spaces.
                </p>
                <p>
                  Living and working near the ocean, my work is naturally influenced by the rhythm of tides and the vastness of twilight. I work primarily with acrylics, charcoal, and mixed media on canvas, building deep, tactile textures that catch light in subtle, shifting ways.
                </p>
                <p>
                  This digital journal was born from a desire to strip away the transactional nature of art. I wanted a space where a painting is not just a thumbnail in an ecommerce cart, but a piece of a story that you are invited to participate in, interpret, and make yours.
                </p>
              </motion.section>

              {/* Philosophy */}
              <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="space-y-4 max-w-[65ch]"
              >
                <h3 className="font-serif text-lg tracking-wider text-text-primary">
                  Artistic Philosophy
                </h3>
                <blockquote className="border-l-2 border-accent-gold/40 pl-6 py-1 italic font-serif text-base text-text-secondary leading-relaxed">
                  &ldquo;A painting is not complete when the artist signs it. It is completed in the silence of the viewer’s mind, where interpretation transforms pigment into emotion.&rdquo;
                </blockquote>
              </motion.section>

              {/* Timeline */}
              <motion.section 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="space-y-8 pt-4"
              >
                <h3 className="font-serif text-lg tracking-wider text-text-primary">
                  Timeline of Exploration
                </h3>
                <div className="relative border-l border-border-subtle pl-6 space-y-8">
                  {timelineEvents.map((event, index) => (
                    <div key={index} className="relative">
                      {/* Timeline Dot */}
                      <span className="absolute -left-[31px] top-1.5 h-2 w-2 rounded-full bg-accent-gold border border-bg-primary" />
                      
                      <span className="font-serif text-xs text-accent-gold tracking-widest">{event.year}</span>
                      <h4 className="mt-1 font-serif text-sm text-text-primary tracking-wide">{event.title}</h4>
                      <p className="mt-2 text-xs text-text-secondary leading-relaxed max-w-[60ch]">{event.description}</p>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Signature */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="pt-8 flex flex-col items-start"
              >
                <p className="font-handwriting text-3xl text-accent-gold select-none">
                  Meenaja Morris
                </p>
              </motion.div>

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
