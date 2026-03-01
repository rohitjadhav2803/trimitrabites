import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ProductCard from '@/components/ProductCard';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function Home() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['featured-products'],
    queryFn: () => base44.entities.Product.filter({ featured: true }, '-created_date', 4),
  });

  const handleAddToCart = (product) => {
    window.dispatchEvent(new CustomEvent('addToCart', { detail: product }));
  };

  return (
    <div>
      <HeroSection />
      
      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12"
          >
            <div>
              <p className="text-amber-600 font-medium mb-2">Our Bestsellers</p>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900">
                Featured Products
              </h2>
            </div>
            <Link to={createPageUrl('Products')}>
              <Button variant="ghost" className="mt-4 md:mt-0 text-stone-600 hover:text-amber-600">
                View All Products
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-stone-100 rounded-2xl aspect-square animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories Showcase */}
      <section className="py-20 bg-gradient-to-b from-stone-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Explore our wide range of premium dry fruits and traditional delicacies
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: 'Cashews', emoji: '🥜', color: 'from-amber-100 to-amber-50', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300' },
              { name: 'Almonds', emoji: '🌰', color: 'from-orange-100 to-orange-50', image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=300' },
              { name: 'Pistachios', emoji: '🟢', color: 'from-green-100 to-green-50', image: 'https://images.unsplash.com/photo-1525706485117-4c7b93716f90?w=300' },
              { name: 'Kishmish', emoji: '🍇', color: 'from-purple-100 to-purple-50', image: 'https://images.unsplash.com/photo-1596451190630-186aff535bf2?w=300' },
              { name: 'Ladu', emoji: '🟡', color: 'from-yellow-100 to-yellow-50', image: 'https://images.unsplash.com/photo-1666190097528-6e4e2a2c9d51?w=300' },
            ].map((cat, index) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={createPageUrl('Products') + `?category=${cat.name.toLowerCase()}`}
                  className={`block group relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br ${cat.color}`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-semibold text-lg">{cat.name}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FeaturesSection />
      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-20 bg-stone-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-600 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
            >
              Ready to Experience Premium Quality?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-stone-300 text-lg mb-8"
            >
              Join thousands of happy customers who trust TrimitraBites for their dry fruit needs.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link to={createPageUrl('Products')}>
                <Button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-6 rounded-full text-lg font-medium">
                  Shop Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}