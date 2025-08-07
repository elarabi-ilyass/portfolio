import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaHeart } from 'react-icons/fa';

const Footer = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10
      }
    }
  };

  const pulseVariants = {
    initial: { scale: 1 },
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        repeatType: 'loop'
      }
    }
  };

  return (
    <motion.footer 
      className="bg-gradient-to-r bg-[#d8dde2] rounded-xl  text-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <div className="pt-12 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          className="flex flex-col items-center justify-center"
          variants={containerVariants}
        >
          {/* Social Links */}
          <motion.div 
            className="flex space-x-6 mb-8"
            variants={itemVariants}
          >
            <motion.a 
              href="https://github.com/elarabi-ilyass?tab=repositories" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className=" transition-colors"
            >
              <FaGithub className="h-6 w-6" />
            </motion.a>
            <motion.a 
              href="https://www.linkedin.com/in/el-arabi-ilyass-854726277/" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className=" transition-colors"
            >
              <FaLinkedin className="h-6 w-6" />
            </motion.a>
            <motion.a 
              href="https://www.instagram.com/ilyassselarabi/" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className=" transition-colors"
            >
              <FaInstagram className="h-6 w-6" />
            </motion.a>
          </motion.div>

          {/* Copyright Text */}
          <motion.div 
            className="text-center"
            variants={itemVariants}
          >
            <motion.p 
              className="text-gray-400 text-sm md:text-base"
              whileHover={{ scale: 1.02 }}
            >
              Copyright © {new Date().getFullYear()}, {" "}
              <motion.a 
                href="#" 
                className="text-white font-medium hover:text-blue-400 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Ilyass
              </motion.a>{" "}
              All Rights Reserved.
            </motion.p>
          </motion.div>

          {/* Made with love */}
          <motion.div 
            className="mt-4 flex items-center"
            variants={itemVariants}
          >
            <span className="text-gray-500 text-sm mr-1">Made with</span>
            <motion.span
              variants={pulseVariants}
              initial="initial"
              animate="animate"
              className="text-red-500"
            >
              <FaHeart className="inline-block" />
            </motion.span>
            <span className="text-gray-500 text-sm ml-1">in Morocco</span>
          </motion.div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;