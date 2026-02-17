import { motion } from 'motion/react';
import { Code2, Database, Zap, ShoppingCart, Sparkles, Layers } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Code2,
      title: 'Custom Web Development',
      description: 'End-to-end site builds with custom layouts, interactions, and UX that convert.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Database,
      title: 'Wix Velo Development',
      description: 'Advanced functionality, database-driven sites, dynamic elements, automation & more.',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Zap,
      title: 'API & Third-Party Integrations',
      description: 'Payment gateways, CRM connections, automation workflows, custom API logic.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Sparkles,
      title: 'Site Redesign & Performance Optimization',
      description: 'Speed, SEO readiness, mobile responsiveness and UX improvements.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: ShoppingCart,
      title: 'E-Commerce & Marketplace Solutions',
      description: 'Flexible, scalable stores with subscription models, variable pricing & more.',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Layers,
      title: 'Full-Stack Solutions',
      description: 'Complete MERN stack development with modern frameworks and best practices.',
      color: 'from-rose-500 to-pink-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Services I{' '}
            <span className="bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
              Specialize In
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to deployment, I provide comprehensive web development solutions tailored to your business needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="h-full bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="size-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
