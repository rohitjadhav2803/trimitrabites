import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function ProductCard({ product, onAddToCart, index = 0 }) {
  const discount = product.original_price 
    ? Math.round((1 - product.price / product.original_price) * 100) 
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100"
    >
      {/* Image Container */}
      <Link to={createPageUrl('ProductDetail') + `?id=${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-stone-50 to-amber-50">
          <img
            src={product.image_url || 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.featured && (
              <Badge className="bg-gradient-to-r from-amber-500 to-amber-600 text-white border-0 px-3 py-1">
                <Sparkles className="w-3 h-3 mr-1" />
                Premium
              </Badge>
            )}
            {discount > 0 && (
              <Badge className="bg-rose-600 text-white border-0 px-3 py-1">
                {discount}% OFF
              </Badge>
            )}
          </div>

          {/* Quick Add */}
          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <Button
              onClick={(e) => {
                e.preventDefault();
                onAddToCart(product);
              }}
              className="w-full bg-stone-900 hover:bg-stone-800 text-white rounded-xl py-6 font-medium"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        <p className="text-xs font-medium text-amber-700 uppercase tracking-wider mb-2">
          {product.category}
        </p>
        
        <Link to={createPageUrl('ProductDetail') + `?id=${product.id}`}>
          <h3 className="font-semibold text-stone-900 text-lg mb-1 group-hover:text-amber-700 transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-stone-500 text-sm mb-3">{product.weight}</p>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-stone-200'
                }`}
              />
            ))}
            <span className="text-sm text-stone-500 ml-1">({product.rating})</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-stone-900">₹{product.price}</span>
          {product.original_price && (
            <span className="text-sm text-stone-400 line-through">
              ₹{product.original_price}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}