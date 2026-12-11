import React from 'react';
import { motion } from 'framer-motion';

const BARCODE_BARS = [2, 4, 1, 3, 2, 5, 1, 3, 2, 4, 2, 3];

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-off-white px-6 md:px-12 py-20">
      
      {/* Background large text / grain */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center overflow-hidden">
        <h1 className="text-[30vw] font-serif font-bold text-deep-dark tracking-tighter whitespace-nowrap">01</h1>
      </div>
      
      {/* Grain overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] opacity-10 mix-blend-overlay"></div>

      <div className="max-w-[1500px] w-full mx-auto relative z-10 flex flex-col xl:flex-row items-stretch justify-between gap-12 lg:gap-20">
        
        {/* Editorial Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="hidden xl:flex flex-col justify-between w-64 shrink-0 border-r border-deep-dark/10 pr-6 py-8"
        >
          <div>
            <p className="text-xs font-semibold tracking-widest-lg uppercase text-accent mb-8">The Developer</p>
            <ul className="space-y-4 text-sm font-medium text-deep-dark/70">
              <li className="whitespace-nowrap">CSE Undergraduate · 2027</li>
              <li>Full-Stack Developer</li>
              <li>AI / GenAI Enthusiast</li>
              <li>Backend & System Design</li>
              <li>Hackathon Runner-Up</li>
              <li>InnovaHack Finalist</li>
              <li className="whitespace-nowrap">Paytm AI Build for India Finalist</li>
            </ul>
          </div>
          <div className="text-xs tracking-widest uppercase text-deep-dark/40 font-semibold">
            Vol. I — 2026
          </div>
        </motion.div>

        {/* Main Content & Cover Artwork */}
        <div className="flex-1 flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Main Typography */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-semibold tracking-widest-lg uppercase text-deep-dark/60 mb-6"
            >
              Issue 01 — 2026
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="text-xl md:text-2xl font-serif mb-8 text-deep-dark"
            >
              ANUSHKA JOSHI
            </motion.h2>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-8xl lg:text-display leading-[0.85] tracking-tight mb-10 font-serif"
            >
              CODE.<br/>
              <span className="italic text-accent">CURIOUS.</span><br/>
              FEARLESS.
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <p className="text-xl md:text-2xl font-serif text-deep-dark mb-2 font-medium">
                Full-Stack Developer & AI Engineer
              </p>
              <p className="text-base text-deep-dark/70 max-w-md leading-relaxed font-serif">
                Building end-to-end applications, designing backend systems, and developing AI-powered solutions. I enjoy turning complex ideas into functional products through clean code, thoughtful architecture, and experimentation.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-6 text-sm font-semibold tracking-widest uppercase"
            >
              <motion.a 
                href="/Anushka_Joshi_Resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="border-b border-deep-dark pb-1 hover:text-accent hover:border-accent transition-colors duration-200 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-off-white rounded-sm"
              >
                [ View Resume ]
              </motion.a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 pt-6 border-t border-deep-dark/10 grid grid-cols-3 gap-4 sm:gap-8 max-w-md"
            >
              <div>
                <div className="text-2xl font-serif text-deep-dark mb-0.5">8+</div>
                <div className="text-[10px] tracking-widest uppercase font-semibold text-deep-dark/50">Featured Projects</div>
              </div>
              <div>
                <div className="text-2xl font-serif text-deep-dark mb-0.5">3x</div>
                <div className="text-[10px] tracking-widest uppercase font-semibold text-deep-dark/50">Hackathon Honors</div>
              </div>
              <div>
                <div className="text-2xl font-serif text-deep-dark mb-0.5">Solo</div>
                <div className="text-[10px] tracking-widest uppercase font-semibold text-deep-dark/50">Intern Platform</div>
              </div>
            </motion.div>
          </div>

          {/* Cover Artwork (Vogue style) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="w-full lg:w-1/2 aspect-[3/4] relative overflow-hidden group bg-deep-dark/5"
          >
            {/* Portrait Image */}
            <img 
              src="/portrait.png" 
              alt="Anushka Joshi Portrait" 
              className="w-full h-full object-cover grayscale-[20%] contrast-125 hover:grayscale-0 hover:scale-105 transition-all duration-[1.5s] ease-out"
            />
            
            {/* Outline border to mimic magazine edge */}
            <div className="absolute inset-4 border border-deep-dark/10 pointer-events-none z-10"></div>
            
            {/* Magazine Barcode / Details */}
            <div className="absolute bottom-6 right-6 flex flex-col items-end gap-1 opacity-50 z-20">
              <div className="w-16 h-8 bg-off-white/80 flex gap-0.5 p-1">
                {BARCODE_BARS.map((width, i) => (
                  <div key={i} className="h-full bg-deep-dark" style={{ width: `${width}px`, marginLeft: '1px' }}></div>
                ))}
              </div>
              <span className="text-[8px] font-sans text-deep-dark bg-off-white/80 px-1">9 780201 379624</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
