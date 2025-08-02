import { motion } from "framer-motion";

const pricingPlans = [
  {
    title: "Basic Showcase Site",
    description: "Ideal for small businesses or personal portfolios",
    price: "3000",
    pages: "1-5 pages",
    hosting: "Without hosting",
    features: [
      { text: "Responsive design (React + Tailwind)", available: true },
      { text: "Laravel backend API", available: true },
      { text: "Contact form with email", available: true },
      { text: "Basic SEO optimization", available: true },
      { text: "1 revision round", available: true },
      { text: "Admin dashboard", available: false },
      { text: "E-commerce functionality", available: false },
      { text: "cPanel hosting setup", available: false },
    ],
  },
  {
    title: "Advanced Showcase Site",
    description: "Professional website with advanced features",
    price: "5000",
    pages: "5-10 pages",
    hosting: "With cPanel hosting (1 year)",
    features: [
      { text: "Everything in Basic", available: true },
      { text: "Custom animations (Framer Motion)", available: true },
      { text: "Content management system", available: true },
      { text: "Admin dashboard", available: true },
      { text: "3 revision rounds", available: true },
      { text: "Advanced SEO setup", available: true },
      { text: "cPanel hosting + SSL", available: true },
      { text: "Maintenance (3 months)", available: true },
    ],
  },
  {
    title: "E-commerce Solution",
    description: "Complete online store solution",
    price: "8000",
    pages: "15+ pages",
    hosting: "With cPanel hosting (1 year)",
    features: [
      { text: "Product catalog", available: true },
      { text: "Shopping cart", available: true },
      { text: "Stripe/PayPal integration", available: true },
      { text: "Admin dashboard", available: true },
      { text: "User accounts", available: true },
      { text: "Mobile-first design", available: true },
      { text: "SEO optimized", available: true },
      { text: "Maintenance (6 months)", available: true },
    ],
  },
];

const PricingSection = () => {
  const ArrowIcon = () => (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      className="shrink-0"
    >
      <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
    </svg>
  );

  const CartIcon = () => (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      className="shrink-0"
    >
      <path d="M12.0049 2C15.3186 2 18.0049 4.68629 18.0049 8V9H22.0049V11H20.8379L20.0813 20.083C20.0381 20.6013 19.6048 21 19.0847 21H4.92502C4.40493 21 3.97166 20.6013 3.92847 20.083L3.17088 11H2.00488V9H6.00488V8C6.00488 4.68629 8.69117 2 12.0049 2ZM18.8309 11H5.17788L5.84488 19H18.1639L18.8309 11ZM13.0049 13V17H11.0049V13H13.0049ZM9.00488 13V17H7.00488V13H9.00488ZM17.0049 13V17H15.0049V13H17.0049ZM12.0049 4C9.86269 4 8.1138 5.68397 8.00978 7.80036L8.00488 8V9H16.0049V8C16.0049 5.8578 14.3209 4.10892 12.2045 4.0049L12.0049 4Z" />
    </svg>
  );

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <section id="pricing" className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-12"
        >
          <motion.p variants={itemVariants} className="text-sm sm:text-base font-medium text-[#8c8c91] mb-2 tracking-wider uppercase">
            Pricing
          </motion.p>
          <motion.h2 variants={itemVariants} className="text-4xl font-bold mt-2 mb-4">
            Flexible Pricing Plan
          </motion.h2>
          <motion.p variants={itemVariants} className="text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your business needs
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="flex"
            >
              <div className={`bg-white rounded-xl shadow-lg overflow-hidden flex flex-col w-full 
                ${index === 1 ? "border-2 border-blue-500 relative" : "border border-gray-200"}`}>
                
                {index === 1 && (
                  <div className="bg-blue-500 text-white text-sm font-bold py-1 px-4 text-center">
                    Most Popular
                  </div>
                )}
                
                <div className="p-8 border-b">
                  <h3 className="text-2xl font-bold text-gray-800">{plan.title}</h3>
                  <p className="text-gray-600 mt-2">{plan.description}</p>
                  <div className="mt-6 mb-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}dh</span>
                    {plan.hosting && (
                      <span className="text-gray-500 block mt-1 text-sm">{plan.hosting}</span>
                    )}
                  </div>
                </div>

                <div className="p-8 flex-grow">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className={`flex items-start ${!feature.available ? "text-gray-400" : "text-gray-700"}`}>
                        <span className="mr-2 mt-0.5">
                          <ArrowIcon />
                        </span>
                        <span className={!feature.available ? "line-through" : ""}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-8 pb-8">
                  <motion.a
                    href="#contact"
                    whileTap={{ scale: 0.95 }}
                    className={`w-full flex justify-center items-center gap-2 text-center py-3 px-6 rounded-lg font-medium transition-colors
                      ${index === 1 ? 
                        "bg-blue-600 hover:bg-blue-700 text-white" : 
                        "bg-gray-900 hover:bg-gray-800 text-white"}`}
                  >
                    Get Started
                    <CartIcon className="inline ml-2" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;