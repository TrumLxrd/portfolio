import { motion } from 'motion/react';

export function Contact() {
  const links = [
    { label: 'email', href: 'adhamshouka@icloud.com' },
    { label: 'github', href: 'https://github.com/TrumLxrd' },
    { label: 'linkedin', href: 'https://www.linkedin.com/in/adham-tarek-7625b828b/' },
    { label: 'twitter', href: 'https://x.com/TrumLxrd' },
  ];

  return (
    <section
      id="contact"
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
            <p className="text-gray-600">let's connect</p>
          </motion.div>
          
          <div className="md:col-span-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-24">
              {links.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {link.label === 'email' ? (
                    <div className="flex items-center justify-between p-6 border border-gray-800 rounded-2xl">
                      <span className="text-gray-300">
                        {link.href}
                      </span>
                    </div>
                  ) : (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between p-6 border border-gray-800 hover:border-[#EA580C] rounded-2xl transition-all duration-300 hover:bg-gray-900/30"
                    >
                      <span className="text-gray-300 group-hover:text-[#EA580C] transition-colors duration-300">
                        {link.label}
                      </span>
                      <span className="text-gray-700 group-hover:text-[#EA580C] transition-colors duration-300">
                        →
                      </span>
                    </a>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6 }}
              className="border-t border-gray-900 pt-10"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <p className="text-gray-700">
                  © {new Date().getFullYear()} adham shouka
                </p>
                <p className="text-gray-700">
                  designed & built with care
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}