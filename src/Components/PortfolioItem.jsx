import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image1 from '../assets/Ilyatex.png';
import Image2 from '../assets/MaisonGlace.jpeg';
import Image3 from '../assets/OsakaSolution.png';
import Image4 from '../assets/Vcard.png';

// Portfolio data
const portfolioItems = [
  {
    id: 1,
    title: "Ilyatex ",
    category: "html & css & js & Laravel",
    image: Image1,
    subTitle: "html & css & js & Laravel",
    link:"https://ilyatex.com"
  },
  {
    id: 2,
    title: "Maison Glace",
    category: "html & css & js & Laravel",
    image: Image2,
    subTitle: "html & css & js & Laravel",
    link:"https://maisonglaces.ma/menudigital"
  },
  {
    id: 3,
    title: "Osaka Solution",
    category: "html & css & js & Laravel",
    image: Image3,
    subTitle: "html & css & js & Laravel",
    link:"https://osakamaroc.ma/"
  },
  {
    id: 4,
    title: "Vcard",
    category: "React & Laravel",
    image: Image4,
    subTitle: "React & Laravel",
    link:"https://vcards.ma/"
  },
];

// Filter buttons
const filters = [
  { id: 'all', label: 'All' },
  { id: 'React & Laravel', label: 'React & Laravel' },
  { id: 'html & css & js & Laravel', label: 'html & css & js & Laravel' }
];

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: {
      duration: 0.3,
      ease: "easeIn"
    }
  }
};

const PortfolioItem = ({ title, subTitle, image,link }) => (
  <motion.div 
    className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
    variants={item}
  >
    <div className="relative h-64 overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
        <motion.div 
          className="details-btn bg-white bg-opacity-90 p-3 rounded-full text-gray-800 hover:bg-opacity-100 transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
        <a href={link}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M16.0037 9.41421L7.39712 18.0208L5.98291 16.6066L14.5895 8H7.00373V6H18.0037V17H16.0037V9.41421Z" />
          </svg>
        </a>
        </motion.div>
      </div>
    </div>
    <div className="p-6 bg-white dark:bg-gray-800">
      <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{subTitle}</span>
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mt-1">{title}</h3>
    </div>
  </motion.div>
);

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  const handleFilter = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm sm:text-base font-medium text-[#8c8c91] mb-2 tracking-wider uppercase">Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mt-2">
            Creative Portfolio
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              onClick={() => handleFilter(filter.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-[#b8bcc0] text-white shadow-md'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
            
              {filter.label}
            
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <PortfolioItem
                key={item.id}
                title={item.title}
                subTitle={item.subTitle}
                image={item.image}
                link={item.link}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;