import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  onNavigate: (id: string) => void;
  isLightMode?: boolean;
}

const Hero: React.FC<Props> = ({ onNavigate, isLightMode }) => {
  return (
    <section className={`relative h-screen flex flex-col items-center justify-center overflow-hidden px-12 transition-colors duration-500 ${isLightMode ? 'bg-[#F8F7F2]' : 'bg-obsidian'}`}>
      {/* Cinematic Vignette */}
      <div className={`absolute inset-0 z-10 pointer-events-none transition-opacity duration-1000 ${isLightMode ? 'bg-[radial-gradient(circle_at_center,transparent_0%,rgba(248,247,242,1)_90%)]' : 'bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,10,1)_90%)]'}`} />
      
      {/* Background Motion Blur Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: isLightMode ? [0.1, 0.2, 0.1] : [0.3, 0.5, 0.3],
          x: [-20, 20, -20]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-gold/5 blur-[120px] rounded-full"
      />

      <div className="relative z-20 w-full max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <span className={`inline-block px-6 py-2 border text-gold text-[10px] md:text-xs uppercase tracking-[0.5em] font-bold mb-8 md:mb-12 rounded-full transition-colors ${isLightMode ? 'border-gold/20' : 'border-luxury/40'}`}>
            Phek • Nagaland
          </span>
          
          <h1 className="heading-big text-[22vw] md:text-[14vw] mask-text leading-none pt-4 pb-8 md:pb-12 overflow-visible">
            THIPUZU
          </h1>
          
          <div className="flex items-center gap-8 mt-2 w-full justify-center">
            <div className={`h-[1px] flex-1 max-w-[60px] md:max-w-[100px] hidden sm:block transition-colors ${isLightMode ? 'bg-black/10' : 'bg-luxury'}`} />
            <p className={`text-2xl md:text-5xl font-light uppercase tracking-widest transition-colors ${isLightMode ? 'text-black/70' : 'text-bone/70'}`}>
              Kingdom Above the Clouds
            </p>
            <div className={`h-[1px] flex-1 max-w-[60px] md:max-w-[100px] hidden sm:block transition-colors ${isLightMode ? 'bg-black/10' : 'bg-luxury'}`} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="mt-16 md:mt-24 flex flex-wrap justify-center gap-10"
        >
          {['about', 'tourism', 'faith'].map((section) => (
            <button 
              key={section}
              onClick={() => onNavigate(section)}
              className="group flex flex-col items-center gap-3"
            >
              <span className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-colors ${isLightMode ? 'text-black/40' : 'text-bone/40'} group-hover:text-gold`}>
                {section === 'about' ? 'Origins' : section === 'tourism' ? 'Journey' : 'Covenant'}
              </span>
              <div className={`w-12 h-[2px] transition-all duration-700 group-hover:w-24 ${isLightMode ? 'bg-gold/30' : 'bg-luxury'}`} />
            </button>
          ))}
        </motion.div>
      </div>

      {/* Vertical Decorative Lines */}
      <div className={`absolute left-12 bottom-0 h-[15vh] w-px hidden md:block transition-colors ${isLightMode ? 'bg-black/10' : 'bg-luxury/20'}`} />
      <div className={`absolute right-12 bottom-0 h-[15vh] w-px hidden md:block transition-colors ${isLightMode ? 'bg-black/10' : 'bg-luxury/20'}`} />
    </section>
  );
};

export default Hero;