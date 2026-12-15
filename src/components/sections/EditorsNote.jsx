import React from 'react';
import { motion } from 'framer-motion';

const revealProps = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

const EditorsNote = () => {
  return (
    <section id="about" className="relative w-full bg-deep-dark text-off-white py-32 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Section Header */}
        <motion.div
          {...revealProps(0)}
          className="flex flex-col items-center mb-24 text-center"
        >
          <span className="text-accent text-sm font-semibold tracking-widest-lg uppercase mb-4">Section 02</span>
          <h2 className="text-5xl md:text-7xl font-serif">THE STORY SO FAR</h2>
          <div className="w-12 h-[1px] bg-off-white/30 mt-8"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Portrait Image */}
          <motion.div
            {...revealProps(0.1)}
            className="w-full lg:w-5/12 aspect-[3/4] relative group shrink-0 bg-off-white/5"
          >
            <img 
              src="/about-photo.jpg" 
              alt="Anushka Joshi with trophy at VIT Bhopal" 
              className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
            />
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-off-white/10 -z-10"></div>
          </motion.div>

          {/* Article Text */}
          <motion.div
            {...revealProps(0.18)}
            className="flex-1 flex flex-col gap-6 text-lg font-light text-off-white/80 leading-relaxed font-serif"
          >
            
            <p className="text-2xl leading-normal text-off-white">
              <span className="text-6xl float-left mr-4 mt-2 font-bold text-accent leading-none">I</span>’m fascinated by the space between an idea and its execution — where curiosity meets problem-solving, and something that once existed only as a thought becomes real.
            </p>

            <p>
              I’m someone who likes to question how things work, explore what could work better, and take on challenges that push me beyond what I already know. I don't want to simply use technology; I want to understand it, experiment with it, and find meaningful ways to put it to work.
            </p>

            <p>
              I value the process as much as the outcome: the uncomfortable debugging, the unexpected discoveries, the decisions that don't have obvious answers, and the satisfaction of getting something right after several attempts.
            </p>

            <p className="text-xl italic text-off-white/90">
              I'm still figuring things out, still learning, and deliberately choosing challenges that make me better. Because to me, growth isn't about knowing everything. It's about staying curious enough to keep building.
            </p>

            {/* Signature */}
            <div className="mt-8 pt-6 border-t border-off-white/10">
              <p className="font-serif text-2xl italic text-off-white">Anushka Joshi</p>
              <p className="text-xs tracking-widest uppercase text-off-white/40 mt-1">B.TECH CSE CORE · VIT BHOPAL</p>
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EditorsNote;
