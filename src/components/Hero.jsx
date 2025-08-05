
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative h-[70vh] hero-gradient flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          alt="Fashion model wearing minimalist clothing"
          className="w-full h-full object-cover opacity-20"
          src="https://images.unsplash.com/photo-1591939761718-83bb3653918a" />
      </div>
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-light text-black mb-6 tracking-tight"
        >
          Minimal. <br />
          <span className="font-medium">Elegant.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto"
        >
          Discover our curated collection of premium fashion pieces designed for the modern minimalist.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link to="/store">
            <Button className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-lg rounded-full">
              Shop Collection
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
