import { motion } from 'motion/react';
import { Globe, MapPin } from 'lucide-react';

export function GlobalReach() {
  const regions = [
    {
      name: 'European Union',
      flag: '🇪🇺',
      description: 'Serving clients across EU with localized solutions',
    },
    {
      name: 'United States & Canada',
      flag: '🇺🇸 🇨🇦',
      description: 'Based in NY, serving North American markets',
    },
    {
      name: 'Australia & Asia',
      flag: '🇦🇺 🌏',
      description: 'Global expertise with local commitment',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-6">
            <Globe className="size-16 text-cyan-400 animate-spin" style={{ animationDuration: '20s' }} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Client Countries I Serve
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <MapPin className="size-6 text-cyan-400" />
            <p className="text-xl text-gray-200">
              Based in <span className="font-semibold text-cyan-400">NY, USA</span>, proudly born in{' '}
              <span className="font-semibold text-purple-400">Pakistan 🇵🇰</span>
            </p>
          </div>
          <p className="text-xl text-gray-300">
            Your business doesn't need borders to succeed — I bring global expertise with local commitment.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {regions.map((region, index) => (
            <motion.div
              key={region.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 text-center"
            >
              <div className="text-6xl mb-4">{region.flag}</div>
              <h3 className="text-2xl font-bold text-white mb-3">{region.name}</h3>
              <p className="text-gray-300 leading-relaxed">{region.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-6 rounded-full shadow-2xl">
            <Globe className="size-8 text-white" />
            <p className="text-white text-xl font-semibold">
              Working seamlessly across time zones for your success
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
