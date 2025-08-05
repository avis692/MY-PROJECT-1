
import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import Newsletter from '@/components/Newsletter';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>LUXE - Premium Fashion Store</title>
        <meta name="description" content="Discover premium fashion with our curated collection of minimalist clothing for men and women. Shop the latest trends in luxury fashion." />
      </Helmet>
      <Hero />
      <FeaturedProducts />
      <Newsletter />
    </>
  );
};

export default HomePage;
