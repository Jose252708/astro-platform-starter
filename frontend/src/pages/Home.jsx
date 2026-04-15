import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Collection from '../components/Collection';
import About from '../components/About';
import Contact from '../components/Contact';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Collection />
      <About />
      <Contact />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Home;
