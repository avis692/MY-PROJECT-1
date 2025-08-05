
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { getProducts } from '@/api/EcommerceApi';
import { Heart, Star, Loader2 } from 'lucide-react';

const ProductCard = ({ product, index }) => {
  const { toast } = useToast();
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    const isInWishlist = wishlist.some(item => item.id === product.id);
    if (isInWishlist) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
      toast({ title: "Removed from wishlist" });
    } else {
      setWishlist([...wishlist, product]);
      toast({ title: "Added to wishlist" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group product-card-hover bg-white rounded-lg overflow-hidden shadow-sm"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            src={product.image || "https://images.unsplash.com/photo-1618749126494-52dd55a238bc"}
          />
          <button
            onClick={(e) => toggleWishlist(e, product)}
            className="absolute top-4 right-4 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Heart className={`h-4 w-4 ${wishlist.some(item => item.id === product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
          </button>
          {product.ribbon_text && (
            <div className="absolute top-4 left-4 bg-black text-white px-2 py-1 text-xs rounded">
              {product.ribbon_text}
            </div>
          )}
        </div>
        <div className="p-4">
          <h4 className="font-medium text-black mb-2 truncate">{product.title}</h4>
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-3 w-3 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
              ))}
            </div>
            <span className="text-xs text-gray-500 ml-2">(100+)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-black">${(product.price_in_cents / 100).toFixed(2)}</span>
            <Button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toast({ title: "Please select options on product page." });
              }}
              className="bg-black text-white hover:bg-gray-800 px-4 py-2 text-sm rounded-full"
            >
              View Options
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { products } = await getProducts({ limit: 4, sort_by: 'order', order: 'ASC' });
        setProducts(products);
      } catch (error) {
        console.error("Failed to fetch featured products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  if (loading) {
    return (
      <div className="py-16 bg-gray-50 flex justify-center items-center">
        <Loader2 className="h-12 w-12 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-light text-black mb-4">Featured Collection</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Handpicked pieces that define contemporary elegance and timeless style.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
