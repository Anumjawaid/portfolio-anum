import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export function SocialProof() {
  const testimonials = [
    {
      text: 'Delivered on time, professional, and highly responsive.',
      author: 'Sarah M.',
      role: 'E-commerce Business Owner',
      location: 'USA',
    },
    {
      text: 'Exceeded expectations — clear communication and quality work.',
      author: 'Michael R.',
      role: 'Startup Founder',
      location: 'EU',
    },
    {
      text: 'Quick delivery and a website that really stands out.',
      author: 'Emily K.',
      role: 'Marketing Director',
      location: 'Canada',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="size-8 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            ⭐ 4.9 / 5 Trusted Across Industries
          </h2>
          <p className="text-xl text-gray-200">
            Real feedback from real clients who trust my work for reliability and excellence
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
            >
              <Quote className="size-10 text-cyan-400 mb-4" />
              <p className="text-white text-lg mb-6 leading-relaxed">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xl">
                  {testimonial.author[0]}
                </div>
                <div>
                  <div className="font-semibold text-white">{testimonial.author}</div>
                  <div className="text-gray-300 text-sm">{testimonial.role}</div>
                  <div className="text-cyan-400 text-sm">{testimonial.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-4 rounded-full">
            <p className="text-white text-xl font-semibold">
              ✪ 33+ successful projects and counting — businesses trust my work for reliability and excellence.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
