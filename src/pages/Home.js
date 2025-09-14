import React from 'react';
import Hero from '../components/HeroSection';
import Features from '../components/Features';
import Pricing from '../components/Pricing';
import Partners from '../components/Partners';
import ContactForm from '../components/ContactForm';

export default function Home(){
  return (
    <div className="container">
      <Hero/>
      <section style={{marginTop:20}}><Features/></section>
      <section id="pricing" style={{marginTop:20}}><Pricing/></section>
      <section style={{marginTop:20}}><Partners/></section>
      <section id="contact" style={{marginTop:20}}><ContactForm/></section>
    </div>
  );
}
