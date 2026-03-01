import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-white">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-3xl">🥜</span>
              <div>
                <h3 className="text-xl font-bold">TrimitraBites</h3>
                <p className="text-xs text-amber-400">Premium Feel In Every Bite</p>
              </div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              Bringing you the finest selection of premium dry fruits and traditional sweets. 
              Quality you can taste, freshness you can trust.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 hover:bg-amber-600 flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 hover:bg-amber-600 flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 hover:bg-amber-600 flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', page: 'Home' },
                { name: 'All Products', page: 'Products' },
                { name: 'Gift Boxes', page: 'Products' },
                { name: 'About Us', page: 'Home' },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={createPageUrl(link.page)} 
                    className="text-stone-400 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Categories</h4>
            <ul className="space-y-3">
              {['Cashews', 'Almonds', 'Pistachios', 'Kishmish', 'Ladu'].map((cat) => (
                <li key={cat}>
                  <Link 
                    to={createPageUrl('Products') + `?category=${cat.toLowerCase()}`}
                    className="text-stone-400 hover:text-amber-400 transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-400 mt-0.5" />
                <div>
                  <p className="text-white">+91 98765 43210</p>
                  <p className="text-stone-500 text-sm">Mon-Sat, 9am-6pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 mt-0.5" />
                <p className="text-stone-400">hello@trimitrabites.com</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 mt-0.5" />
                <p className="text-stone-400">Mumbai, Maharashtra, India</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-500 text-sm">
            © 2024 TrimitraBites. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-stone-500 hover:text-amber-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-stone-500 hover:text-amber-400 transition-colors">Terms of Service</a>
            <a href="#" className="text-stone-500 hover:text-amber-400 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}