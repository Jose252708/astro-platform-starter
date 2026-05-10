import React from 'react';
import Hero from '../components/Hero';
import Collection from '../components/Collection';
import About from '../components/About';
import Contact from '../components/Contact';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Collection />
      <About />
      <Contact />
      <Newsletter />
    </div>
  );
};

export default Home;
