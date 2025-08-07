import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import Bilale from "../assets/Bilale.jpeg";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ChevronLeft } from 'lucide-react';
import { ChevronRight } from 'lucide-react';

const TestimonialCard = () => {
  const sliderRef = useRef(null);

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    initialSlide: 0,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows: false,
          infinite: true,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director, TechStart",
      quote: "Working with you was a game-changer for our web presence. The attention to detail and creative solutions delivered exactly what we needed to stand out in a competitive market.",
      image: Bilale // Replace with actual image
    },
    {
      name: "Michael Chen",
      role: "Founder, GreenEats",
      quote: "The mobile app you developed exceeded our expectations. Your team's technical expertise and commitment to deadlines made the entire process seamless and stress-free.",
      image: Bilale // Replace with actual image
    },
    {
      name: "Amina Diallo",
      role: "CEO, AfriDesign",
      quote: "Your UI/UX designs transformed our customer engagement metrics. The intuitive interfaces you created helped increase our conversion rates by 40% in just three months.",
      image: Bilale // Replace with actual image
    }
  ];

  const cardVariants = {
    offscreen: {
      y: 50,
      opacity: 0
    },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.8
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="py-12 rounded-3xl px-4 sm:px-6 lg:px-8 bg-[#e6eaee]">
      <motion.div 
        className="text-center mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={titleVariants}
      >
        <motion.h3 className="text-sm sm:text-base font-medium text-[#8c8c91] mb-2 tracking-wider uppercase">
          Client Testimonials
        </motion.h3>
        <motion.h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          What Our Clients Say
        </motion.h1>
      </motion.div>

      <div className="relative max-w-7xl mx-auto">
        <Slider ref={sliderRef} {...settings}>
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              className="px-4 py-6"
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
            >
              <div className="bg-white p-8 rounded-xl shadow-lg h-full flex flex-col hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <motion.div 
                    className="w-16 h-16 rounded-full overflow-hidden border-4 border-gray-100"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div className="ml-4">
                    <motion.h2 
                      className="text-xl font-semibold text-gray-900"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {testimonial.name}
                    </motion.h2>
                    <motion.h3 
                      className="text-sm sm:text-base font-medium text-[#8c8c91] mb-2 tracking-wider"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {testimonial.role}
                    </motion.h3>
                  </div>
                </div>
                <motion.p 
                  className="text-gray-600 mb-6 flex-grow italic"
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  "{testimonial.quote}"
                </motion.p>
                <div className="flex justify-end">
                  <motion.div 
                    className="w-8 h-8 text-indigo-600"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 12c0-1.641.488-3.169 1.326-4.448C5.163 6.275 6.622 5.2 8.3 4.8c1.677-.4 3.4-.4 5.077 0 1.678.4 3.137 1.475 3.974 2.752C18.012 8.831 18.5 10.359 18.5 12c0 1.641-.488 3.169-1.326 4.448-1.837 1.277-3.296 2.352-4.974 2.752-1.677.4-3.4.4-5.077 0-1.678-.4-3.137-1.475-3.974-2.752C3.488 15.169 3 13.641 3 12z" />
                    </svg>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </Slider>

        <div className="flex justify-center mt-8 space-x-4">
          <motion.button
            className="px-2 py-2 bg-black text-white rounded-full shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            onClick={() => sliderRef.current.slickPrev()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <ChevronRight className='rotate-180'/>
          </motion.button>
          <motion.button
            className="px-2 py-2 rounded-full bg-black text-white shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            onClick={() => sliderRef.current.slickNext()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <ChevronLeft className='rotate-180'/>
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;