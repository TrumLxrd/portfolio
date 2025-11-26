import { motion } from 'motion/react';

const techStack = [
  { name: 'react', url: 'https://react.dev' },
  { name: 'node.js', url: 'https://nodejs.org' },
  { name: 'tailwind css', url: 'https://tailwindcss.com' },
  { name: 'framer motion', url: 'https://www.framer.com/motion/' },
  { name: 'discord.js', url: 'https://discord.js.org' },
  { name: 'mongodb', url: 'https://www.mongodb.com' },
  { name: 'selenium', url: 'https://www.selenium.dev' },
  { name: '.net framework', url: 'https://dotnet.microsoft.com' },
  { name: 'tmdb', url: 'https://www.themoviedb.org' },
  { name: 'azure', url: 'https://azure.microsoft.com' },
  { name: 'flutter', url: 'https://flutter.dev' },
  { name: 'firebase', url: 'https://firebase.google.com' },
];

export function Tech() {
  return (
    <section
      id="tech"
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
            <p className="text-gray-600">tech stack</p>
          </motion.div>
          
          <div className="md:col-span-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <a
                    href={tech.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 group-hover:text-[#EA580C] transition-colors duration-300 cursor-pointer"
                  >
                    {tech.name}
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}