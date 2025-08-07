import React, { useEffect, useRef } from 'react';
import Icon from "../assets/imgi_23_default.png";
import Ilyass from "../assets/Ilyass.jpeg";
import MonCv from "../assets/CV@EL ARABI ILYASS (1).pdf";

const AboutSection = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const socialRef = useRef(null);
  const listItemsRef = useRef([]);

  useEffect(() => {
    // Charger GSAP depuis CDN
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js';
    script.onload = () => {
      // GSAP animations après chargement
      if (window.gsap && imageRef.current) {
        window.gsap.from(imageRef.current, {
          opacity: 0,
          x: -50,
          duration: 1,
          delay: 0.2
        });
      }

      if (window.gsap && contentRef.current) {
        window.gsap.from(contentRef.current, {
          opacity: 0,
          x: 50,
          duration: 1,
          delay: 0.4
        });
      }

      if (window.gsap && socialRef.current) {
        window.gsap.from(socialRef.current.children[0].children, {
          opacity: 0,
          y: 20,
          stagger: 0.1,
          duration: 0.5,
          delay: 0.6
        });
      }

      // Animation pulse continue
      if (window.gsap) {
        window.gsap.to(".pulse-circle", {
          scale: 1.2,
          opacity: 0.7,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut"
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  // Skills data
  const skills = [
    "HTML / CSS / JavaScript",
    "Problem Solving", 
    "Laravel + React Stack",
    "Responsive Design",
    "MongoDB / MySQL / Sqlite",
    "Git / GitHub",
  ];

  // Social links data
  const socialLinks = [
    { name: "Facebook", icon: facebookIcon, url: "https://www.facebook.com/share/19QSP1QB8r/" },
    { name: "Twitter", icon: instagramIcon, url: "https://www.instagram.com/ilyassselarabi/" },
    { name: "LinkedIn", icon: linkedinIcon, url: "https://www.linkedin.com/in/el-arabi-ilyass-854726277/" },
    { name: "GitHub", icon: githubIcon, url: "https://github.com/elarabi-ilyass?tab=repositories" }
  ];

  const handleButtonClick = (e) => {
    if (window.gsap) {
      window.gsap.to(e.target, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.out"
      });
    }
    
    // Téléchargement du CV
    const link = document.createElement('a');
    link.href = MonCv;
    link.download = 'CV_EL_ARABI_ILYASS.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative mt-[100px] rounded-3xl w-full h-auto min-h-[55vh] md:min-h-[55vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 max-xs:mt-[30px] overflow-hidden"
    >
      <div className="max-w-7xl w-full">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 sm:gap-10 lg:gap-12">
          
          {/* Left Column - Image */}
          <div 
            className="w-full max-w-md lg:max-w-none bg-white border-[#f8f8f8] border-[1.5px] p-4 sm:p-6 lg:p-12 lg:w-5/12 rounded-lg shadow-sm" 
            ref={imageRef}
          >
            <div className="relative">
              <div className="about-image-part text-center">
                <div className="relative inline-block">
                  <img
                    src={Ilyass}
                    alt="About Me"
                    className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 mx-auto shadow-2xl rounded-[10px] object-cover transform hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-syne font-bold mt-4 sm:mt-6 text-gray-300">
                  Ilyass Elarabi
                </h2>
                
                <div className="about-btn btn-one mt-3 sm:mt-4">
                  <div className="flex items-center justify-center gap-2">
                    <h6 className="text-xs sm:text-sm font-medium text-gray-300">
                      Available for Work
                    </h6>
                    <div className="pulse-circle w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500"></div>
                  </div>
                </div>
                
                <div 
                  className="about-social flex justify-center mt-4 sm:mt-6 gap-3 sm:gap-4"
                  ref={socialRef}
                >
                  <ul className="flex gap-3 sm:gap-4">
                    {socialLinks.map((social, index) => (
                      <li 
                        key={index}
                        className="transform transition-transform duration-200"
                      >
                        <a 
                          href={social.url} 
                          className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-sm flex items-center justify-center text-gray-600 hover:text-blue-600 transition-colors shadow-lg hover:shadow-xl"
                          aria-label={social.name}
                        >
                          {social.icon}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="w-full lg:w-7/12 px-2 sm:px-0" ref={contentRef}>
            <div>
              <div className="w-full">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-sans font-bold mb-4 sm:mb-6 text-gray-800 dark:text-white">
                  <span className="font-syne leading-tight sm:leading-[1.2] md:leading-[1.3] lg:leading-[65px] block sm:inline">
                    Hello, I'm Ilyass Elarabi, a{" "}
                  </span>
                  <span className="text-[#8f9599] font-syne leading-tight sm:leading-[1.2] md:leading-[1.3] lg:leading-[65px] border-[0.7px] border-[#e5eaee] px-2 sm:px-[10px] py-1 sm:py-[10px] rounded inline-block mt-2 sm:mt-0 text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                    Full Stack Developer
                  </span>{" "}
                  <span className="leading-tight sm:leading-[1.2] md:leading-[1.3] lg:leading-[65px] font-syne block sm:inline mt-2 sm:mt-0">
                    crafting modern web apps from Rabat.
                  </span>
                </h2>
                
                <div className="hero-btns mb-6 sm:mb-8">
                  <button
                    onClick={handleButtonClick}
                    className="theme-btn inline-flex items-center text-white px-4 sm:px-6 py-3 sm:py-4 bg-black font-medium hover:bg-white hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-sm sm:text-base rounded-sm"
                  >
                    Download CV
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="16" height="16" className="sm:w-5 sm:h-5 ml-2" fill="currentColor">
                      <path d="M3 19H21V21H3V19ZM13 13.1716L19.0711 7.1005L20.4853 8.51472L12 17L3.51472 8.51472L4.92893 7.1005L11 13.1716V2H13V13.1716Z"></path>
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="mt-8 sm:mt-12">
                <h3 className="text-xl sm:text-2xl font-bold dark:text-white mb-4 sm:mb-6">
                  Mes Compétences
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {skills.map((skill, index) => (
                    <li 
                      key={index}
                      ref={el => listItemsRef.current[index] = el}
                      className="flex items-center text-gray-700 dark:text-gray-300 p-3 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105"
                    >
                      <div className="w-10 h-auto"><img src={Icon} alt='iCON'/></div>
                      <span className="font-medium">{skill}</span>
                      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="ml-auto text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        <path d="M16.0037 9.41421L7.39712 18.0208L5.98291 16.6066L14.5895 8H7.00373V6H18.0037V17H16.0037V9.41421Z"></path>
                      </svg>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// SVG Icons as components
const facebookIcon = (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="18" height="18" className="sm:w-5 sm:h-5" fill="currentColor">
    <path d="M12.001 2C6.47813 2 2.00098 6.47715 2.00098 12C2.00098 16.9913 5.65783 21.1283 10.4385 21.8785V14.8906H7.89941V12H10.4385V9.79688C10.4385 7.29063 11.9314 5.90625 14.2156 5.90625C15.3097 5.90625 16.4541 6.10156 16.4541 6.10156V8.5625H15.1931C13.9509 8.5625 13.5635 9.33334 13.5635 10.1242V12H16.3369L15.8936 14.8906H13.5635V21.8785C18.3441 21.1283 22.001 16.9913 22.001 12C22.001 6.47715 17.5238 2 12.001 2Z"></path>
  </svg>
);

const instagramIcon = (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"></path>
  </svg>
);

const linkedinIcon = (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor">
    <path d="M6.94048 4.99993C6.94011 5.81424 6.44608 6.54702 5.69134 6.85273C4.9366 7.15845 4.07187 6.97605 3.5049 6.39155C2.93793 5.80704 2.78195 4.93715 3.1105 4.19207C3.43906 3.44699 4.18654 2.9755 5.00048 2.99993C6.08155 3.03238 6.94097 3.91837 6.94048 4.99993ZM7.00048 8.47993H3.00048V20.9999H7.00048V8.47993ZM13.3205 8.47993H9.34048V20.9999H13.2805V14.4299C13.2805 10.7699 18.0505 10.4299 18.0505 14.4299V20.9999H22.0005V13.0699C22.0005 6.89993 14.9405 7.12993 13.2805 10.1599L13.3205 8.47993Z"></path>
  </svg>
);

const githubIcon = (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor">
    <path d="M5.88401 18.6533C5.58404 18.4526 5.32587 18.1975 5.0239 17.8369C4.91473 17.7065 4.47283 17.1524 4.55811 17.2583C4.09533 16.6833 3.80296 16.417 3.50156 16.3089C2.9817 16.1225 2.7114 15.5499 2.89784 15.0301C3.08428 14.5102 3.65685 14.2399 4.17672 14.4263C4.92936 14.6963 5.43847 15.1611 6.12425 16.0143C6.03025 15.8974 6.46364 16.441 6.55731 16.5529C6.74784 16.7804 6.88732 16.9182 6.99629 16.9911C7.20118 17.1283 7.58451 17.1874 8.14709 17.1311C8.17065 16.7489 8.24136 16.3783 8.34919 16.0358C5.38097 15.3104 3.70116 13.3952 3.70116 9.63971C3.70116 8.40085 4.0704 7.28393 4.75917 6.3478C4.5415 5.45392 4.57433 4.37284 5.06092 3.15636C5.1725 2.87739 5.40361 2.66338 5.69031 2.57352C5.77242 2.54973 5.81791 2.53915 5.89878 2.52673C6.70167 2.40343 7.83573 2.69705 9.31449 3.62336C10.181 3.41879 11.0885 3.315 12.0012 3.315C12.9129 3.315 13.8196 3.4186 14.6854 3.62277C16.1619 2.69 17.2986 2.39649 18.1072 2.52651C18.1919 2.54013 18.2645 2.55783 18.3249 2.57766C18.6059 2.66991 18.8316 2.88179 18.9414 3.15636C19.4279 4.37256 19.4608 5.45344 19.2433 6.3472C19.9342 7.28337 20.3012 8.39208 20.3012 9.63971C20.3012 13.3968 18.627 15.3048 15.6588 16.032C15.7837 16.447 15.8496 16.9105 15.8496 17.4121C15.8496 18.0765 15.8471 18.711 15.8424 19.4225C15.8412 19.6127 15.8397 19.8159 15.8375 20.1281C16.2129 20.2109 16.5229 20.5077 16.6031 20.9089C16.7114 21.4504 16.3602 21.9773 15.8186 22.0856C14.6794 22.3134 13.8353 21.5538 13.8353 20.5611C13.8353 20.4708 13.836 20.3417 13.8375 20.1145C13.8398 19.8015 13.8412 19.599 13.8425 19.4094C13.8471 18.7019 13.8496 18.0716 13.8496 17.4121C13.8496 16.7148 13.6664 16.2602 13.4237 16.051C12.7627 15.4812 13.0977 14.3973 13.965 14.2999C16.9314 13.9666 18.3012 12.8177 18.3012 9.63971C18.3012 8.68508 17.9893 7.89571 17.3881 7.23559C17.1301 6.95233 17.0567 6.54659 17.199 6.19087C17.3647 5.77663 17.4354 5.23384 17.2941 4.57702L17.2847 4.57968C16.7928 4.71886 16.1744 5.0198 15.4261 5.5285C15.182 5.69438 14.8772 5.74401 14.5932 5.66413C13.7729 5.43343 12.8913 5.315 12.0012 5.315C11.111 5.315 10.2294 5.43343 9.40916 5.66413C9.12662 5.74359 8.82344 5.69492 8.57997 5.53101C7.8274 5.02439 7.2056 4.72379 6.71079 4.58376C6.56735 5.23696 6.63814 5.77782 6.80336 6.19087C6.94565 6.54659 6.87219 6.95233 6.61423 7.23559C6.01715 7.8912 5.70116 8.69376 5.70116 9.63971C5.70116 12.8116 7.07225 13.9683 10.023 14.2999C10.8883 14.3971 11.2246 15.4769 10.5675 16.0482C10.3751 16.2156 10.1384 16.7802 10.1384 17.4121V20.5611C10.1384 21.5474 9.30356 22.2869 8.17878 22.09C7.63476 21.9948 7.27093 21.4766 7.36613 20.9326C7.43827 20.5204 7.75331 20.2116 8.13841 20.1276V19.1381C7.22829 19.1994 6.47656 19.0498 5.88401 18.6533Z"></path>
  </svg>
);

export default AboutSection;