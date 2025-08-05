
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SuccessPage = () => {
  return (
    <>
      <Helmet>
        <title>Payment Successful - LUXE</title>
        <meta name="description" content="Your order has been placed successfully." />
      </Helmet>
      <div className="min-h-[60vh] flex items-center justify-center bg-gray-50 p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center bg-white p-10 rounded-lg shadow-lg max-w-lg w-full"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
          >
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment Successful!</h1>
          <p className="text-gray-600 mb-8">
            Thank you for your order. We've received your payment and are getting your items ready for shipment. You will receive an email confirmation shortly.
          </p>
          <Link to="/store">
            <Button className="bg-black text-white hover:bg-gray-800 px-8 py-3 text-lg rounded-full">
              Continue Shopping
            </Button>
          </Link>
        </motion.div>
      </div>
    </>
  );
};

export default SuccessPage;
