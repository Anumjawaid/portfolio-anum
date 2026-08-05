import { motion } from 'motion/react';
import { Search, Lightbulb, Code, Rocket } from 'lucide-react';

export function Process() {
  const steps = [
    {
      icon: Search,
      title: 'Discovery',
      description: 'We align on goals, audience, and outcomes.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Lightbulb,
      title: 'Strategy',
      description: 'Tailored solution design — no cookie-cutter templates.',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Code,
      title: 'Build & Review',
      description: 'Iterative development with clear updates.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Rocket,
      title: 'Launch & Support',
      description: 'Final delivery + optional maintenance.',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How I Work —{' '}
            <span className="bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
              Simple & Transparent
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            No surprises, real communication, and your success is the priority.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-transparent" />
                )}

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative z-10 text-center"
                >
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="size-10 text-white" />
                  </div>
                  <div className="absolute top-0 right-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {index + 1}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-purple-100 to-cyan-100 px-8 py-6 rounded-2xl border-2 border-purple-200">
            <p className="text-gray-900 text-xl font-semibold">
              💼 Your success is the priority — from discovery to launch and beyond
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
