import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Heart, Minus, Plus, Truck, Shield, RotateCcw, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ProductDetail() {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const products = await base44.entities.Product.filter({ id: productId });
      return products[0];
    },
    enabled: !!productId,
  });

  const { data: relatedProducts = [] } = useQuery({
    queryKey: ['related-products', product?.category],
    queryFn: () => base44.entities.Product.filter({ category: product.category }, '-created_date', 4),
    enabled: !!product?.category,
  });

  const handleAddToCart = (p) => {
    window.dispatchEvent(new CustomEvent('addToCart', { detail: p || { ...product, quantity } }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="text-6xl mb-4">🥜</div>
        <h2 className="text-2xl font-bold text-stone-900 mb-2">Product Not Found</h2>
        <p className="text-stone-500">The product you're looking for doesn't exist.</p>
      </div>
    );
  }

  const discount = product.original_price
    ? Math.round((1 - product.price / product.original_price) * 100)
    : 0;

  const images = [
    product.image_url || 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600',
    'https://images.unsplash.com/photo-1606050627494-25a5c5b39a5d?w=600',
    'https://images.unsplash.com/photo-1590080876351-941da357a5e9?w=600',
  ];

  return (
    <div>
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === i ? 'border-amber-500' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Badges */}
              <div className="flex gap-2">
                {product.featured && (
                  <Badge className="bg-amber-100 text-amber-800 border-amber-200">Premium</Badge>
                )}
                {discount > 0 && (
                  <Badge className="bg-rose-100 text-rose-800 border-rose-200">{discount}% OFF</Badge>
                )}
                <Badge variant="outline" className="border-stone-200">
                  {product.category}
                </Badge>
              </div>

              {/* Title */}
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-2">
                  {product.name}
                </h1>
                <p className="text-stone-500">{product.weight}</p>
              </div>

              {/* Rating */}
              {product.rating && (
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-stone-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-stone-600">{product.rating} / 5</span>
                  <span className="text-stone-400">|</span>
                  <span className="text-stone-500">128 reviews</span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-bold text-stone-900">₹{product.price}</span>
                {product.original_price && (
                  <span className="text-xl text-stone-400 line-through">
                    ₹{product.original_price}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-stone-600 leading-relaxed">{product.description}</p>

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-stone-600 font-medium">Quantity:</span>
                <div className="flex items-center border border-stone-200 rounded-xl">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center hover:bg-stone-50 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center hover:bg-stone-50 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <Button
                  onClick={() => handleAddToCart()}
                  className="flex-1 bg-stone-900 hover:bg-stone-800 text-white py-6 rounded-xl text-lg font-medium"
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button variant="outline" size="icon" className="w-14 h-14 rounded-xl">
                  <Heart className="w-5 h-5" />
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-100">
                {[
                  { icon: Truck, text: 'Free Shipping' },
                  { icon: Shield, text: 'Quality Assured' },
                  { icon: RotateCcw, text: 'Easy Returns' },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center text-center p-4 rounded-xl bg-stone-50">
                    <item.icon className="w-6 h-6 text-amber-600 mb-2" />
                    <span className="text-sm text-stone-600">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Tabs */}
          <div className="mt-16">
            <Tabs defaultValue="benefits" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0">
                <TabsTrigger
                  value="benefits"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-amber-500 data-[state=active]:bg-transparent px-6 py-4"
                >
                  Health Benefits
                </TabsTrigger>
                <TabsTrigger
                  value="details"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-amber-500 data-[state=active]:bg-transparent px-6 py-4"
                >
                  Product Details
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-amber-500 data-[state=active]:bg-transparent px-6 py-4"
                >
                  Reviews
                </TabsTrigger>
              </TabsList>
              <TabsContent value="benefits" className="pt-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Why It's Good For You</h3>
                    <ul className="space-y-3">
                      {(product.benefits || [
                        'Rich in healthy fats and protein',
                        'Excellent source of vitamins and minerals',
                        'Supports heart health',
                        'Boosts brain function',
                        'Natural energy booster',
                      ]).map((benefit, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-500 mt-0.5" />
                          <span className="text-stone-600">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-amber-50 rounded-2xl p-6">
                    <h4 className="font-semibold mb-3">Nutritional Information</h4>
                    <p className="text-stone-600 text-sm">Per 100g serving</p>
                    <div className="mt-4 space-y-3">
                      {[
                        { label: 'Energy', value: '553 kcal' },
                        { label: 'Protein', value: '18.2g' },
                        { label: 'Fat', value: '43.8g' },
                        { label: 'Carbohydrates', value: '30.2g' },
                        { label: 'Fiber', value: '3.3g' },
                      ].map((item) => (
                        <div key={item.label} className="flex justify-between">
                          <span className="text-stone-600">{item.label}</span>
                          <span className="font-medium">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="details" className="pt-8">
                <div className="prose prose-stone max-w-none">
                  <p>
                    Our premium {product.name} is carefully sourced from the finest orchards and processed with utmost care to retain its natural flavor and nutritional value. Each batch undergoes rigorous quality checks to ensure you receive only the best.
                  </p>
                  <h4>Storage Instructions</h4>
                  <p>
                    Store in a cool, dry place away from direct sunlight. Once opened, transfer to an airtight container and consume within 30 days for best taste and freshness.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="pt-8">
                <p className="text-stone-500">Reviews coming soon...</p>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.filter((p) => p.id !== product.id).length > 0 && (
        <section className="py-16 bg-stone-50">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-2xl font-bold text-stone-900 mb-8">You May Also Like</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts
                .filter((p) => p.id !== product.id)
                .slice(0, 4)
                .map((p, index) => (
                  <ProductCard key={p.id} product={p} index={index} onAddToCart={handleAddToCart} />
                ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}