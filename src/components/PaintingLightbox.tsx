"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

interface PaintingLightboxProps {
  imageUrl: string;
  title: string;
}

export default function PaintingLightbox({ imageUrl, title }: PaintingLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="relative mx-auto w-full max-w-4xl">
        {/* Ambient Aura Background */}
        <div className="absolute inset-0 z-0 hidden md:block">
          <Image
            src={imageUrl}
            alt="aura"
            fill
            unoptimized
            sizes="100vw"
            className="object-cover blur-[100px] opacity-40 scale-110 transform-gpu translate-z-0"
          />
        </div>

        {/* Actual Painting Container */}
        <div 
          className="relative z-10 aspect-[4/5] w-full overflow-hidden bg-bg-secondary border border-border-subtle group cursor-none shadow-2xl"
          onClick={() => setIsOpen(true)}
        >
          <Image
            src={imageUrl}
            alt={title}
            fill
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="bg-bg-primary/80 backdrop-blur-sm p-4 rounded-full text-white mix-blend-difference">
              <ZoomIn className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-12 cursor-auto"
            onClick={() => setIsOpen(false)}
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
            >
              <X className="w-8 h-8" />
              <span className="sr-only">Close</span>
            </button>
            
            <div className="relative w-full h-full max-w-6xl max-h-[90vh] flex items-center justify-center">
              <Image
                src={imageUrl}
                alt={`Zoomed in view of ${title}`}
                fill
                unoptimized
                className="object-contain cursor-auto"
                sizes="100vw"
                quality={100}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
