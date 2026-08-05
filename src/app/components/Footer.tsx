import { motion } from 'motion/react';
import { Linkedin, Mail, Globe, Heart } from 'lucide-react';
import { Button } from './ui/button';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Anum Jawaid
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Wix Certified Web Developer, Velo Expert & API Specialist. Building high-performing websites and API integrations that drive growth for businesses worldwide.
              </p>
              <div className="flex gap-4">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white rounded-full"
                  onClick={() => window.open('https://linkedin.com/', '_blank')}
                >
                  <Linkedin className="size-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white rounded-full"
                  onClick={() => window.location.href = 'mailto:your.email@example.com'}
                >
                  <Mail className="size-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-white rounded-full"
                  onClick={() => window.open('https://your-portfolio.com', '_blank')}
                >
                  <Globe className="size-5" />
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-cyan-400 transition-colors duration-200"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-xl font-bold mb-4">Specializations</h4>
            <ul className="space-y-3 text-gray-300">
              <li>Custom Web Development</li>
              <li>Wix Velo Development</li>
              <li>API Integrations</li>
              <li>E-Commerce Solutions</li>
              <li>Performance Optimization</li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              ✦ Copyright © {currentYear} Anum Jawaid — Web Development & API Solutions
            </p>
            <p className="flex items-center gap-2 text-gray-400">
              Made with <Heart className="size-4 text-red-500 fill-red-500" /> from NY, USA 🇺🇸
            </p>
          </div>
        </motion.div>
      </div>

      {/* Call-to-action strip */}
      <motion.div
        className="bg-gradient-to-r from-purple-600 to-cyan-600 py-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white text-xl font-semibold">Ready to start your project?</p>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-purple-500 hover:bg-white hover:text-purple-600 rounded-full"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get Your Custom Quote →
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-purple-500 hover:bg-white hover:text-purple-600 rounded-full"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book a Free Strategy Call →
            </Button>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
