import { motion } from 'motion/react';

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 bg-black"
    >
      <div className="container mx-auto max-w-6xl py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="space-y-16"
        >
          <div className="space-y-10">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              className="text-white tracking-tight"
            >
              adham shouka
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
              className="text-gray-400 max-w-4xl"
            >
              front end developer crafting clean, modern interfaces
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="pt-2"
          >
            <a
              href="mailto:adham.shouka@example.com"
              className="inline-block px-10 py-5 border-2 border-[#EA580C] text-[#EA580C] hover:bg-[#EA580C] hover:text-black transition-all duration-300 hover:scale-105 rounded-full"
            >
              get in touch
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}