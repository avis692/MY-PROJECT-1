import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

const SalePage = () => {
  return (
    <>
      <Helmet>
        <title>Exclusive Sales - Supplement Store</title>
        <meta name="description" content="Check out our limited-time deals and discounts on top supplements." />
      </Helmet>
      <div className="min-h-[60vh] bg-gradient-to-br from-white to-gray-100 py-12 px-6 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-10 rounded-xl shadow-lg max-w-3xl w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.3 }}
            className="flex justify-center mb-6"
          >
            <div className="flex items-center gap-2 bg-red-100 text-red-600 px-4 py-2 rounded-full">
              <Flame className="w-6 h-6" />
              <span className="font-semibold text-lg">Hot Sale</span>
            </div>
          </motion.div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">🔥 Mega Supplement Sale</h1>
          <p className="text-gray-700 mb-8">
            Enjoy up to <span className="text-red-600 font-semibold">40% OFF</span> on select stacks, proteins, and vitamins. Limited time only!
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link to="/products">
              <button className="bg-black text-white hover:bg-gray-800 px-6 py-3 text-lg rounded-full">
                Shop Now
              </button>
            </Link>
            <Link to="/cart">
              <button className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 px-6 py-3 text-lg rounded-full">
                View Cart
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SalePage;
