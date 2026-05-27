'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function PhilosophySection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  
  const headingInView = useInView(headingRef, { once: true, margin: '-100px' });
  const gridInView = useInView(gridRef, { once: true, margin: '-100px' });

  return (
    <section className="bg-black py-28 md:py-40 px-6 overflow-hidden flex justify-center">
      <div className="w-full max-w-6xl">
        
        {/* Heading */}
        <motion.h2
          ref={headingRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl text-white tracking-tight mb-16 md:mb-24 font-sans"
        >
          Innovation{' '}
          <span className="font-serif italic text-white/40 font-normal">x</span>{' '}
          Vision
        </motion.h2>

        {/* Two-Column Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* Left Column: Video */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={gridInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl overflow-hidden aspect-[4/3] relative border border-white/5"
          >
            <video
              className="w-full h-full object-cover"
              muted
              autoPlay
              loop
              playsInline
              preload="auto"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
            />
          </motion.div>

          {/* Right Column: Text Blocks */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={gridInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8 md:gap-10 justify-center h-full"
          >
            {/* Block 1 */}
            <div className="space-y-3">
              <span className="text-white/40 text-xs tracking-[0.2em] uppercase font-semibold block">
                Choose your space
              </span>
              <p className="text-white/70 text-base md:text-lg leading-relaxed font-sans">
                Every meaningful breakthrough begins at the intersection of disciplined strategy and remarkable creative vision. We operate at that crossroads, turning bold thinking into tangible outcomes that move people and reshape industries.
              </p>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-white/10" />

            {/* Block 2 */}
            <div className="space-y-3">
              <span className="text-white/40 text-xs tracking-[0.2em] uppercase font-semibold block">
                Shape the future
              </span>
              <p className="text-white/70 text-base md:text-lg leading-relaxed font-sans">
                We believe that the best work emerges when curiosity meets conviction. Our process is designed to uncover hidden opportunities and translate them into experiences that resonate long after the first impression.
              </p>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
