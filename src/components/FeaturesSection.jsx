import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Award, Truck, Heart, Shield, Package } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: '100% Natural',
    description: 'No preservatives, no artificial flavors. Just pure, natural goodness.',
    color: 'bg-green-100 text-green-700'
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Handpicked and sorted for the finest quality you deserve.',
    color: 'bg-amber-100 text-amber-700'
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Free shipping on orders above ₹999. Delivered fresh to your door.',
    color: 'bg-blue-100 text-blue-700'
  },
  {
    icon: Heart,
    title: 'Health First',
    description: 'Rich in nutrients, perfect for a healthy lifestyle.',
    color: 'bg-rose-100 text-rose-700'
  },
  {
    icon: Shield,
    title: 'Quality Assured',
    description: 'Rigorous quality checks to ensure premium standards.',
    color: 'bg-purple-100 text-purple-700'
  },
  {
    icon: Package,
    title: 'Gift Ready',
    description: 'Beautiful packaging perfect for gifting loved ones.',
    color: 'bg-orange-100 text-orange-700'
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            Why Choose <span className="text-gradient">TrimitraBites</span>?
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            We're committed to bringing you the finest dry fruits with uncompromising quality and exceptional taste.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-stone-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-stone-100"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900 mb-3">{feature.title}</h3>
              <p className="text-stone-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}