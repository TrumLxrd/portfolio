import { motion } from 'motion/react';

const experiences = [
  {
    id: 1,
    period: '2024 - present',
    company: 'devnxt',
    role: 'co-founder & frontend developer',
  },
];

export function Experience() {
  return (
    <section
      id="experience"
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
            <p className="text-gray-600">experience</p>
          </motion.div>
          
          <div className="md:col-span-4 space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="space-y-4 p-6 -mx-4 md:-mx-6 rounded-lg hover:bg-gray-900/30 transition-all duration-300"
              >
                <h3 className="text-white">{exp.role}</h3>
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                  <p className="text-gray-400">{exp.company}</p>
                  <span className="text-gray-600">{exp.period}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}