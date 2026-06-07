import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../../mock';

const BoldSkillsSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  
  const coreSkills = skills.slice(0, 6);
  const alsoStrongSkills = skills.slice(6);

  return (
    <section id="skills" className="py-32 px-6 relative overflow-hidden">
      <div className="section-watermark" style={{ top: '5%', left: '-5%' }}>05</div>
      
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          className="text-center mb-24 gradient-text"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ fontFamily: 'Clash Display, Inter, sans-serif' }}
        >
          What I bring
        </motion.h2>
        
        {/* Core Skills - Animated Marquee with Edge Fades */}
        <div className="mb-16">
          <motion.h3
            className="text-2xl font-bold text-[#EDE9FE] mb-8 text-center"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Core
          </motion.h3>
          
          <div className="relative overflow-hidden px-4">
            {/* Animated Marquee with Padding */}
            <motion.div
              className="flex gap-6 whitespace-nowrap"
              animate={{
                x: [0, -1200],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear",
                },
              }}
            >
              {/* Triple for seamless loop with proper spacing */}
              {[...coreSkills, ...coreSkills, ...coreSkills, ...coreSkills].map((skill, index) => (
                <motion.div
                  key={`${skill.name}-${index}`}
                  className="px-8 py-4 bg-gradient-to-r from-[#7C3AED] to-[#C026D3] text-white rounded-full border-2 border-[#FF5C39]/30 font-bold text-xl shadow-lg inline-block flex-shrink-0"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  style={{ fontFamily: 'Clash Display, Inter, sans-serif' }}
                >
                  {skill.name}
                </motion.div>
              ))}
            </motion.div>
            
            {/* Gradient Fade Masks on Edges - Wider and Softer */}
            <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#0E0B1F] via-[#0E0B1F]/80 to-transparent pointer-events-none z-10" />
            <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-[#0E0B1F] via-[#0E0B1F]/80 to-transparent pointer-events-none z-10" />
          </div>
        </div>
        
        {/* Also Strong - Scatter Grid */}
        <div>
          <motion.h3
            className="text-xl font-semibold text-[#9D97B5] mb-8 text-center"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            Also strong
          </motion.h3>
          
          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.08
                }
              }
            }}
          >
            {alsoStrongSkills.map((skill, index) => (
              <motion.span
                key={skill.name}
                className="px-6 py-3 bg-[#1A1430] text-[#9D97B5] rounded-full border border-[#7C3AED]/20 hover:text-[#EDE9FE] hover:border-[#FF5C39] hover:bg-[#FF5C39]/10 transition-all duration-300 font-medium text-lg"
                variants={{
                  hidden: { 
                    opacity: 0, 
                    scale: 0,
                    rotate: Math.random() * 360
                  },
                  visible: { 
                    opacity: 1, 
                    scale: 1,
                    rotate: 0,
                    transition: {
                      type: "spring",
                      stiffness: 260,
                      damping: 20
                    }
                  }
                }}
                whileHover={{ scale: 1.15, rotate: Math.random() * 10 - 5 }}
              >
                {skill.name}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BoldSkillsSection;