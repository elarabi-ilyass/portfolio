import { motion } from "framer-motion";

const ContactSection = () => {
  // SVG Icons as components
  const LocationIcon = () => (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="currentColor"
    >
      <path d="M12 20.8995L16.9497 15.9497C19.6834 13.2161 19.6834 8.78392 16.9497 6.05025C14.2161 3.31658 9.78392 3.31658 7.05025 6.05025C4.31658 8.78392 4.31658 13.2161 7.05025 15.9497L12 20.8995ZM12 23.7279L5.63604 17.364C2.12132 13.8492 2.12132 8.15076 5.63604 4.63604C9.15076 1.12132 14.8492 1.12132 18.364 4.63604C21.8787 8.15076 21.8787 13.8492 18.364 17.364L12 23.7279ZM12 13C13.1046 13 14 12.1046 14 11C14 9.89543 13.1046 9 12 9C10.8954 9 10 9.89543 10 11C10 12.1046 10.8954 13 12 13ZM12 15C9.79086 15 8 13.2091 8 11C8 8.79086 9.79086 7 12 7C14.2091 7 16 8.79086 16 11C16 13.2091 14.2091 15 12 15Z"></path>
    </svg>
  );

  const PhoneIcon = () => (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="currentColor"
    >
      <path d="M9.36556 10.6821C10.302 12.3288 11.6712 13.698 13.3179 14.6344L14.2024 13.3961C14.4965 12.9845 15.0516 12.8573 15.4956 13.0998C16.9024 13.8683 18.4571 14.3353 20.0789 14.4637C20.599 14.5049 21 14.9389 21 15.4606V19.9234C21 20.4361 20.6122 20.8657 20.1022 20.9181C19.5723 20.9726 19.0377 21 18.5 21C9.93959 21 3 14.0604 3 5.5C3 4.96227 3.02742 4.42771 3.08189 3.89776C3.1343 3.38775 3.56394 3 4.07665 3H8.53942C9.0611 3 9.49513 3.40104 9.5363 3.92109C9.66467 5.54288 10.1317 7.09764 10.9002 8.50444C11.1427 8.9484 11.0155 9.50354 10.6039 9.79757L9.36556 10.6821ZM6.84425 10.0252L8.7442 8.66809C8.20547 7.50514 7.83628 6.27183 7.64727 5H5.00907C5.00303 5.16632 5 5.333 5 5.5C5 12.9558 11.0442 19 18.5 19C18.667 19 18.8337 18.997 19 18.9909V16.3527C17.7282 16.1637 16.4949 15.7945 15.3319 15.2558L13.9748 17.1558C13.4258 16.9425 12.8956 16.6915 12.3874 16.4061L12.3293 16.373C10.3697 15.2587 8.74134 13.6303 7.627 11.6707L7.59394 11.6126C7.30849 11.1044 7.05754 10.5742 6.84425 10.0252Z"></path>
    </svg>
  );

  const EmailIcon = () => (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="currentColor"
    >
      <path d="M3 3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3ZM20 7.23792L12.0718 14.338L4 7.21594V19H20V7.23792ZM4.51146 5L12.0619 11.662L19.501 5H4.51146Z"></path>
    </svg>
  );

  const SendIcon = () => (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      fill="currentColor"
    >
      <path d="M3 3H21C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3ZM20 7.23792L12.0718 14.338L4 7.21594V19H20V7.23792ZM4.51146 5L12.0619 11.662L19.501 5H4.51146Z"></path>
    </svg>
  );

  return (
    <section id="contact" className="contact-area py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="row">
          <div className="col-xl-12 col-lg-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="section-title text-center"
            >
              <p className="text-lg font-medium text-gray-600">Contact</p>
              <h2 className="text-4xl font-bold mt-2 mb-12">
                Get in Touch with Me!
              </h2>
            </motion.div>
          </div>
        </div>

        <div className="row">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex  flex-col lg:flex-row gap-8 "
          >
            {/* Contact Info Column */}
            <div className="w-full lg:w-1/3 ">
              <motion.div
                className="contact-content-part rounded-xl bg-[#e6eaee]  "
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {/* Location */}
                <motion.div
                  className="single-contact p-[20px] px-12 "
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <div className="contact-icon w-12 h-12  rounded-full flex items-center justify-left ">
                    <LocationIcon className='bg-[#e6eaee]' />
                  </div>
                  <h2 className="text-[18px] font-semibold mb-2">Adress:</h2>
                  <p className="text-gray-600 text-[16px]">Rabat, Temara hay maghreb arabi</p>
                </motion.div>

                {/* Phone */}
                <motion.div
                  className="single-contact p-[20px] px-12 "
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <div className="contact-icon w-12 h-12  rounded-full flex items-center justify-left ">
                    <PhoneIcon />
                  </div>
                  <h2 className="text-[18px] font-semibold mb-2">contact number:</h2>
                  <p className="text-gray-600 text-[16px]">0634257247</p>
                </motion.div>

                {/* Email */}
                <motion.div
                  className="single-contact p-6 px-12 "
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <div className="contact-icon w-12 h-12  rounded-full flex items-center justify-left ">
                    <EmailIcon />
                  </div>
                  <h2 className="text-[18px]  font-semibold mb-2">Email us:</h2>
                  <p className="text-gray-600 text-[16px]">ilyasselarabi07@gmail.com</p>
                </motion.div>
              </motion.div>
            </div>

            {/* Contact Form Column */}
            <div className="w-full lg:w-2/3">
              <motion.div
                className="contact-form  p-8 rounded-lg border-[1.4px]"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <form id="contactForm" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="form-group">
                      <label
                        htmlFor="name"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Full Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          className="w-full px-4 py-3 border bg-[#f9f9f9] border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-gray-100"
                          placeholder="Steve Milner"
                          required
                        />
                      </div>
                    </div>

                    {/* Email Input */}
                    <div className="form-group">
                      <label
                        htmlFor="email"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="w-full px-4 py-3 border bg-[#f9f9f9] border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-gray-100"
                          placeholder="hello@websitename.com"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message Textarea */}
                  <div className="form-group">
                    <label
                      htmlFor="message"
                      className="block text-gray-700 font-medium mb-2"
                    >
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      className="w-full px-4 py-3 border bg-[#f9f9f9] border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-gray-100"
                      rows="6"
                      placeholder="Write Your message"
                      required
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="form-group">
                    <button
                      type="submit"
                      className="theme-btn bg-black hover:bg-white hover:text-black text-white py-3 px-6  inline-flex items-center transition-colors duration-300"
                    >
                      Send Me Message{" "}
                      <span className="ml-2">
                        <SendIcon />
                      </span>
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;