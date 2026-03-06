import React from 'react';
import Navbar from '../../components/navbar/navbar';
import Hero from '../../components/home/hero';
import Hero2 from '../../components/home/hero2';
import Hero3 from '../../components/home/hero3';
import Hero4 from '../../components/home/hero4';
import Footer from '../../components/footer';


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Hero2 />
      <Hero3 />
      <Hero4 />
      <Footer/>
    </>
  );
}