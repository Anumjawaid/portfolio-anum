import { motion } from 'motion/react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Send, Calendar, Mail, User, MessageSquare, Clock } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: '',
    timezone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // In a real app, this would send the data to a backend
    alert('Thank you! Your message has been received. I will get back to you within 24 hours.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ready to Build Something{' '}
            <span className="bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
              Exceptional?
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            📩 Let's connect and bring your vision to life
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side - Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-lg flex items-center gap-2 mb-2">
                  <User className="size-5 text-purple-600" />
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="h-12 text-lg"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-lg flex items-center gap-2 mb-2">
                  <Mail className="size-5 text-cyan-600" />
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="h-12 text-lg"
                />
              </div>

              <div>
                <Label htmlFor="project" className="text-lg flex items-center gap-2 mb-2">
                  <MessageSquare className="size-5 text-green-600" />
                  Your Project Brief / Needs
                </Label>
                <Textarea
                  id="project"
                  name="project"
                  placeholder="Tell me about your project, goals, and requirements..."
                  value={formData.project}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="text-lg"
                />
              </div>

              <div>
                <Label htmlFor="timezone" className="text-lg flex items-center gap-2 mb-2">
                  <Clock className="size-5 text-orange-600" />
                  Preferred Contact Time
                </Label>
                <select
                  id="timezone"
                  name="timezone"
                  value={formData.timezone}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-3 rounded-md border border-gray-300 text-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select your timezone</option>
                  <option value="EU">European Union (EU)</option>
                  <option value="US">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="Asia">Asia</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Send className="mr-2 size-5" />
                Submit & Get Your Quote in 24 Hours
              </Button>
            </form>
          </motion.div>

          {/* Right side - Quick actions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-purple-600 to-cyan-600 p-1 rounded-2xl">
              <div className="bg-white rounded-2xl p-8">
                <Calendar className="size-12 text-purple-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Book a Call</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Schedule a free 15-min strategy session to discuss your project and explore how we can work together.
                </p>
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white rounded-xl"
                  onClick={() => window.open('https://calendly.com/', '_blank')}
                >
                  <Calendar className="mr-2 size-5" />
                  Schedule a Free Strategy Session
                </Button>
              </div>
            </div>

            <motion.div
              className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-8 text-white"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-bold mb-3">Quick Response Time</h3>
              <p className="text-lg leading-relaxed mb-4">
                I typically respond within 24 hours. Your project is important, and I ensure clear, prompt communication every step of the way.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                <span className="font-semibold">Available for new projects</span>
              </div>
            </motion.div>

            <div className="bg-gradient-to-br from-gray-900 to-purple-900 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Why Choose Me?</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 text-xl">✓</span>
                  <span>90+ successful projects delivered</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 text-xl">✓</span>
                  <span>4.9★ average client rating</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 text-xl">✓</span>
                  <span>Transparent pricing & timelines</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 text-xl">✓</span>
                  <span>Global experience, local commitment</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
