
import React from 'react';
import { useToast } from '@/components/ui/use-toast';

const Footer = () => {
  const { toast } = useToast();
  const showToast = () => toast({ title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀" });

  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="text-2xl font-bold">LUXE</span>
            <p className="mt-4 text-gray-400">
              Premium fashion for the modern minimalist. Discover timeless pieces that define contemporary elegance.
            </p>
          </div>
          <div>
            <span className="font-semibold mb-4 block">Shop</span>
            <ul className="space-y-2 text-gray-400">
              <li><button onClick={showToast}>Women</button></li>
              <li><button onClick={showToast}>Men</button></li>
              <li><button onClick={showToast}>Sale</button></li>
              <li><button onClick={showToast}>New Arrivals</button></li>
            </ul>
          </div>
          <div>
            <span className="font-semibold mb-4 block">Support</span>
            <ul className="space-y-2 text-gray-400">
              <li><button onClick={showToast}>Contact Us</button></li>
              <li><button onClick={showToast}>Size Guide</button></li>
              <li><button onClick={showToast}>Shipping</button></li>
              <li><button onClick={showToast}>Returns</button></li>
            </ul>
          </div>
          <div>
            <span className="font-semibold mb-4 block">Company</span>
            <ul className="space-y-2 text-gray-400">
              <li><button onClick={showToast}>About</button></li>
              <li><button onClick={showToast}>Careers</button></li>
              <li><button onClick={showToast}>Privacy</button></li>
              <li><button onClick={showToast}>Terms</button></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 LUXE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
