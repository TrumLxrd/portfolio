import { motion } from 'motion/react';

export function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center px-4 bg-black border-t border-gray-900"
    >
      <div className="container mx-auto max-w-6xl py-20">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-24"
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-1"
          >
            <p className="text-gray-600">about</p>
          </motion.div>
          
          <div className="md:col-span-4 space-y-10 text-gray-300">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="leading-relaxed"
            >
              first-year computer science student and frontend developer at devnxt
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="leading-relaxed"
            >
              passionate about crafting intuitive interfaces and bringing ideas to life through code
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}