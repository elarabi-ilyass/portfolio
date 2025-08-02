import React, { useEffect, useRef, useState } from 'react';

const ServicesSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const serviceRefs = useRef([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [gsapLoaded, setGsapLoaded] = useState(false);

  useEffect(() => {
    // Charger GSAP depuis CDN
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js';
    script.onload = () => {
      setGsapLoaded(true);
      
      // Animations GSAP après chargement
      if (window.gsap) {
        // Animation du titre
        window.gsap.from(titleRef.current, {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power2.out",
          delay: 0.2
        });

        // Animation des cartes de service avec stagger
        window.gsap.from(serviceRefs.current, {
          opacity: 0,
          y: 80,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          delay: 0.5
        });

        // Animation de hover pour les cartes
        serviceRefs.current.forEach((card, index) => {
          if (card) {
            card.addEventListener('mouseenter', () => {
              window.gsap.to(card, {
                y: -10,
                scale: 1.02,
                duration: 0.3,
                ease: "power2.out"
              });
            });

            card.addEventListener('mouseleave', () => {
              window.gsap.to(card, {
                y: 0,
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
              });
            });
          }
        });
      }
    };
    
    document.head.appendChild(script);
    
    // S'assurer que le composant est visible immédiatement
    setIsLoaded(true);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  const services = [
    {
      id: 1,
      title: "Brand Identity Design",
      description: "Kane gives you the blocks & kits you need to create a true website within minutes.",
      icon: (
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="65" height="65" fill="currentColor" className="text-[#999999] ">
          <path d="M2.04932 12.9999H7.52725C7.70624 16.2688 8.7574 19.3053 10.452 21.8809C5.98761 21.1871 2.5001 17.5402 2.04932 12.9999ZM2.04932 10.9999C2.5001 6.45968 5.98761 2.81276 10.452 2.11902C8.7574 4.69456 7.70624 7.73111 7.52725 10.9999H2.04932ZM21.9506 10.9999H16.4726C16.2936 7.73111 15.2425 4.69456 13.5479 2.11902C18.0123 2.81276 21.4998 6.45968 21.9506 10.9999ZM21.9506 12.9999C21.4998 17.5402 18.0123 21.1871 13.5479 21.8809C15.2425 19.3053 16.2936 16.2688 16.4726 12.9999H21.9506ZM9.53068 12.9999H14.4692C14.2976 15.7828 13.4146 18.3732 11.9999 20.5915C10.5852 18.3732 9.70229 15.7828 9.53068 12.9999ZM9.53068 10.9999C9.70229 8.21709 10.5852 5.62672 11.9999 3.40841C13.4146 5.62672 14.2976 8.21709 14.4692 10.9999H9.53068Z"></path>
        </svg>
      )
    },
    {
      id: 2,
      title: "Website Design",
      description: "Kane gives you the blocks & kits you need to create a true website within minutes.",
      icon: (
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="65" height="65" fill="currentColor" className="text-[#999999] ">
          <path d="M6.93912 14.0328C6.7072 14.6563 6.51032 15.2331 6.33421 15.8155C7.29345 15.1189 8.43544 14.6767 9.75193 14.5121C12.2652 14.198 14.4976 12.5385 15.6279 10.4537L14.1721 8.99888L15.5848 7.58417C15.9185 7.25004 16.2521 6.91614 16.5858 6.58248C17.0151 6.15312 17.5 5.35849 18.0129 4.2149C12.4197 5.08182 8.99484 8.50647 6.93912 14.0328ZM17 8.99739L18 9.99669C17 12.9967 14 15.9967 10 16.4967C7.33146 16.8303 5.66421 18.6636 4.99824 21.9967H3C4 15.9967 6 1.99669 21 1.99669C20.0009 4.99402 19.0018 6.99313 18.0027 7.99402C17.6662 8.33049 17.3331 8.66382 17 8.99739Z"></path>
        </svg>
      )
    },
    {
      id: 3,
      title: "Application Design",
      description: "Kane gives you the blocks & kits you need to create a true website within minutes.",
      icon: (
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="65" height="65" fill="currentColor" className="text-[#999999] ">
          <path d="M4.00021 18.9223L2.65056 18.377C2.13849 18.1701 1.89109 17.5873 2.09798 17.0752L4.00021 12.3671V18.9223ZM8.85987 21H7.00021C6.44792 21 6.00021 20.5523 6.00021 20V13.9221L8.85987 21ZM6.02202 5.96771L15.2939 2.22164C15.8059 2.01475 16.3888 2.26215 16.5956 2.77422L22.2147 16.682C22.4216 17.194 22.1742 17.7769 21.6622 17.9838L12.3903 21.7298C11.8783 21.9367 11.2954 21.6893 11.0885 21.1773L5.46944 7.2695C5.26255 6.75743 5.50995 6.1746 6.02202 5.96771ZM9.00021 9.00004C9.55249 9.00004 10.0002 8.55233 10.0002 8.00004C10.0002 7.44776 9.55249 7.00004 9.00021 7.00004C8.44792 7.00004 8.00021 7.44776 8.00021 8.00004C8.00021 8.55233 8.44792 9.00004 9.00021 9.00004Z"></path>
        </svg>
      )
    }
  ];

  // Style inline pour s'assurer que le composant est visible immédiatement
  const sectionStyle = {
    opacity: isLoaded ? 1 : 0,
    transition: 'opacity 0.3s ease-in-out'
  };

  return (
    <section 
      id="services" 
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
      style={sectionStyle}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16" ref={titleRef}>
          <div className="inline-block">
            <p className="text-sm sm:text-base font-medium text-[#8c8c91] mb-2 tracking-wider uppercase">
              Services
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
              Quality Services
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-gray-800 to-gray-400 mx-auto mt-4 rounded-full"></div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={service.id}
              ref={el => serviceRefs.current[index] = el}
              className="group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 lg:p-10 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 h-full flex flex-col">
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="text-center flex-1 flex flex-col">
                  <h4 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4   transition-colors duration-300">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed flex-1">
                    {service.description}
                  </p>
                  
                  {/* Call to Action */}
                  
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating decorative circles */}
          <div className="absolute top-20 left-10 w-32 h-32 bg-gray-200 dark:bg-blue-900 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 bg-gray-400 dark:bg-purple-900 rounded-full opacity-20 animate-bounce"></div>
          <div className="absolute top-1/2 left-20 w-16 h-16 bg-gray-500 dark:bg-green-900 rounded-full opacity-20 animate-ping"></div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;