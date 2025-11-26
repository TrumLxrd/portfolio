import { motion } from 'motion/react';

const projects = [
  {
    id: 1,
    year: '2025',
    title: 'portfolio',
    stack: 'react, tailwind css, framer motion',
    link: '#',
  },
  {
    id: 2,
    year: '2025',
    title: 'vidplus_scraper',
    stack: 'sora, tmdb, node.js',
    link: 'https://github.com/TrumLxrd/Vidplus-Scraper',
  },
  {
    id: 3,
    year: '2023',
    title: 'barold',
    stack: 'discord.js, node.js, mongodb',
    link: 'https://github.com/TrumLxrd/Barold',
  },
  {
    id: 4,
    year: '2023',
    title: 'topgg_auto_voter',
    stack: 'node.js, selenium',
    link: 'https://github.com/TrumLxrd/Top.gg-Auto-voter',
  },
  {
    id: 5,
    year: '2021',
    title: 'beastx',
    stack: 'c#, .net framework, lua',
    link: 'https://github.com/TrumLxrd/BeastX',
  },
];

export function Projects() {
  return (
    <section
      id="work"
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
            <p className="text-gray-600">selected work</p>
          </motion.div>
          
          <div className="md:col-span-4 space-y-8 md:space-y-12">
            {projects.map((project, index) => (
              <motion.a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.08 }}
                className="block group cursor-pointer p-6 md:p-8 -mx-4 md:-mx-6 rounded-2xl border border-transparent hover:border-gray-800 hover:bg-gray-900/30 transition-all duration-300"
              >
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-white group-hover:text-[#EA580C] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                      <p className="text-gray-400">{project.stack}</p>
                      <span className="text-gray-600">{project.year}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[#EA580C] opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span>view project</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}