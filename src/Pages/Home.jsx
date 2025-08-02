import React, { useEffect } from 'react';
import HeroSection from '../Components/HeroSection.jsx';
import AboutSection from '../Components/AboutSection.jsx';
import ServicesSection from '../Components/ServicesSection.jsx';
import Resume from '../Components/Resume.jsx';
import PortfolioItem from '../Components/PortfolioItem.jsx';
import TestimonialCard from '../Components/TestimonialCard.jsx';
import PricingSection from '../Components/PricingSection.jsx';
import ContactSection from '../Components/ContactSection.jsx';
import Footer from '../Components/Footer.jsx';
// Import AOS library
import AOS from 'aos';
import 'aos/dist/aos.css'; // AOS styles

const Home = () => {
  // Initialize AOS when component mounts
  useEffect(() => {
    AOS.init({
      duration: 800, // Animation duration
      easing: 'ease-in-out', // Easing type
      once: false, // Whether animation should happen only once
      mirror: true, // Whether elements should animate out while scrolling past them
    });
  }, []);

  return (
    <>
      <div className='rounded-2xl'>
        <HeroSection 
          data-aos="fade-up" 
          data-aos-delay="100"
        />
        <AboutSection 
          data-aos="fade-up" 
          data-aos-delay="200"
        />
        <ServicesSection 
          data-aos="fade-up" 
          data-aos-delay="300"
        />
        <Resume 
          data-aos="fade-up" 
          data-aos-delay="400"
        />
        <PortfolioItem 
          data-aos="fade-up" 
          data-aos-delay="500"
        />
        <TestimonialCard 
          data-aos="fade-up" 
          data-aos-delay="600"
        />
        <PricingSection 
          data-aos="fade-up" 
          data-aos-delay="700"
        />
        <ContactSection 
          data-aos="fade-up" 
          data-aos-delay="800"
        />
        <Footer
          data-aos="fade-up" 
          data-aos-delay="900"
        />
      </div>
    </>
  );
};

export default Home;