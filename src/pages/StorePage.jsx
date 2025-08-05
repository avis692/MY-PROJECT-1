
import React from 'react';
import { Helmet } from 'react-helmet';
import ProductsList from '@/components/ProductsList';

const StorePage = () => {
  return (
    <>
      <Helmet>
        <title>Store - LUXE</title>
        <meta name="description" content="Browse our full collection of premium fashion for men and women." />
      </Helmet>
      <div className="bg-white">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">Our Collection</h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              Timeless designs, exceptional quality. Explore the full range of LUXE apparel.
            </p>
          </div>
          <ProductsList />
        </div>
      </div>
    </>
  );
};

export default StorePage;
