import React from 'react';
import { motion } from 'framer-motion';

// Constants
const RESUME_ITEMS = {
  experience: [
    { 
      years: '2021 - Present', 
      title: 'Themeforest Market', 
      company: 'Web Designer',
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M3 18.5V5C3 3.34315 4.34315 2 6 2H20C20.5523 2 21 2.44772 21 3V21C21 21.5523 20.5523 22 20 22H6.5C4.567 22 3 20.433 3 18.5ZM19 20V17H6.5C5.67157 17 5 17.6716 5 18.5C5 19.3284 5.67157 20 6.5 20H19ZM5 15.3368C5.45463 15.1208 5.9632 15 6.5 15H19V4H6C5.44772 4 5 4.44772 5 5V15.3368Z" />
        </svg>
      )
    },
    { 
      years: '2021 - 2023', 
      title: 'Envato Theme Developer', 
      company: 'Web Development',
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M20 5H4V19L13.2 13.72C13.6 13.5 14 13.5 14.4 13.7L20 17V5ZM4 3H20C21.1 3 22 3.9 22 5V21C22 21.5 21.7 22 21.3 22.2C21.1 22.3 20.9 22.4 20.7 22.4C20.4 22.4 20.2 22.3 20 22.2L14 18.5L8 22.2C7.7 22.4 7.4 22.4 7.1 22.4C6.9 22.4 6.7 22.3 6.5 22.2C6.1 22 5.9 21.5 5.9 21L6 17.3L2 14.9V5C2 3.9 2.9 3 4 3Z" />
        </svg>
      )
    },
    { 
      years: '2021 - 2022', 
      title: 'Marketing Expert GRP', 
      company: 'Web Developer & Business Partner',
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM12.31 11.14C12.12 10.85 11.91 10.55 11.71 10.25C11.52 9.96 11.33 9.66 11.15 9.36C10.96 9.06 10.78 8.75 10.62 8.45C10.45 8.14 10.31 7.83 10.19 7.5C10.07 7.18 10 6.85 10 6.5C10 5.93 10.13 5.46 10.39 5.08C10.66 4.7 11.03 4.5 11.5 4.5C11.8 4.5 12.08 4.6 12.33 4.79C12.58 4.98 12.75 5.23 12.85 5.54C12.95 5.85 13 6.18 13 6.53H15C15 5.63 14.82 4.83 14.46 4.13C14.1 3.43 13.55 2.89 12.81 2.52C12.08 2.15 11.24 1.97 10.29 1.97C9.24 1.97 8.36 2.19 7.65 2.63C6.94 3.07 6.42 3.67 6.08 4.43C5.74 5.19 5.57 6.05 5.57 7C5.57 7.7 5.69 8.32 5.94 8.86C6.18 9.4 6.45 9.89 6.74 10.32C7.03 10.75 7.33 11.15 7.65 11.52C7.97 11.89 8.22 12.25 8.39 12.59C8.56 12.93 8.65 13.28 8.65 13.64C8.65 14.2 8.5 14.66 8.2 15.01C7.9 15.36 7.49 15.54 6.98 15.54C6.63 15.54 6.32 15.44 6.03 15.24C5.74 15.04 5.53 14.77 5.38 14.42L3.5 15.35C3.8 16.05 4.28 16.61 4.94 17.03C5.6 17.45 6.36 17.66 7.22 17.66C8.12 17.66 8.88 17.43 9.5 16.97C10.12 16.51 10.53 15.91 10.72 15.17C10.91 14.43 10.92 13.66 10.75 12.86C10.94 13.22 11.14 13.58 11.35 13.94C11.56 14.3 11.78 14.65 12.01 15C12.24 15.35 12.5 15.68 12.79 16C13.08 16.32 13.41 16.6 13.79 16.85C14.17 17.1 14.61 17.22 15.11 17.22C16.11 17.22 16.89 16.96 17.45 16.45C18.01 15.94 18.29 15.27 18.29 14.45C18.29 13.95 18.18 13.5 17.96 13.09C17.74 12.68 17.45 12.32 17.09 12C16.73 11.68 16.33 11.4 15.89 11.16C15.45 10.92 15 10.7 14.54 10.5C14.08 10.3 13.64 10.12 13.22 9.94C12.8 9.76 12.43 9.56 12.1 9.36C11.77 9.16 11.52 8.93 11.35 8.68C11.18 8.43 11.09 8.13 11.09 7.78C11.09 7.53 11.14 7.32 11.25 7.15C11.36 6.98 11.5 6.86 11.68 6.79C11.86 6.72 12.05 6.69 12.25 6.69C12.55 6.69 12.81 6.78 13.03 6.95C13.25 7.12 13.42 7.35 13.55 7.64L15.43 6.89C15.2 6.36 14.85 5.94 14.39 5.63C13.93 5.32 13.41 5.17 12.82 5.17C12.24 5.17 11.74 5.32 11.31 5.63C10.88 5.94 10.56 6.35 10.35 6.86C10.14 7.37 10.04 7.92 10.04 8.5C10.04 9.2 10.17 9.81 10.43 10.32C10.69 10.83 11 11.28 11.36 11.68C11.72 12.08 12.09 12.45 12.48 12.79C12.87 13.13 13.23 13.45 13.56 13.75C13.89 14.05 14.15 14.35 14.35 14.65C14.55 14.95 14.65 15.26 14.65 15.58C14.65 15.89 14.56 16.15 14.38 16.35C14.2 16.55 13.96 16.65 13.66 16.65C13.36 16.65 13.09 16.55 12.85 16.35C12.61 16.15 12.39 15.88 12.19 15.55C12 15.22 11.81 14.85 11.63 14.45C11.45 14.05 11.28 13.63 11.12 13.19L12.31 11.14Z" />
        </svg>
      )
    },
  ],
  education: [
    { 
      years: '2013 - 2015', 
      title: 'Bachelor Degree of Information Technology', 
      company: 'State University Bangladesh',
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" />
        </svg>
      )
    },
    { 
      years: '2021 - 2024', 
      title: 'Higher Secondary Education', 
      company: 'Premium College United VC',
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" />
        </svg>
      )
    },
    { 
      years: '2021 - 2024', 
      title: 'Webster College', 
      company: 'UI/UX Design',
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" />
        </svg>
      )
    },
  ]
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

const titleVariants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

// Components
const ResumeItem = ({ years, title, company, icon }) => (
  <motion.div 
    className="resume-item bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 dark:border-gray-700"
    variants={itemVariants}
  >
    <div className="flex items-start space-x-3 sm:space-x-4">
      <div className="icon bg-[#f5f6f8] dark:bg-blue-900 p-2 sm:p-3 rounded-full text-[#999999] flex-shrink-0">
        {icon}
      </div>
      <div className="content flex-1">
        <span className="years text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">{years}</span>
        <h4 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mt-1">{title}</h4>
        <span className="company text-xs sm:text-sm text-gray-600 dark:text-gray-300">{company}</span>
      </div>
    </div>
  </motion.div>
);

const ResumeSection = ({ title, subtitle, items }) => (
  <div className="mb-8 sm:mb-12">
    <motion.div 
      className="text-center mb-6 sm:mb-10"
      initial="hidden"
      animate="visible"
      variants={titleVariants}
    >
      <p className="text-sm sm:text-lg font-medium tracking-wider text-[#8c8c91]">{subtitle}</p>
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mt-1 sm:mt-2">{title}</h2>
    </motion.div>

    <motion.div
      className="grid border border-gray-200 dark:border-gray-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10 grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {items.map((item, index) => (
        <ResumeItem key={index} {...item} />
      ))}
    </motion.div>
  </div>
);

// Main Component
const Resume = () => {
  return (
    <section id="resume" className="py-12 sm:py-16 bg-[#e6eaee] dark:bg-gray-900 rounded-none sm:rounded-[30px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="resume-section"
        >
          <ResumeSection 
            title="Work Experience" 
            subtitle="Professional Journey" 
            items={RESUME_ITEMS.experience} 
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="resume-section"
        >
          <ResumeSection 
            title="Education" 
            subtitle="Academic Background" 
            items={RESUME_ITEMS.education} 
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;