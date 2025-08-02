import { useState, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// GSAP initialization
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');
  const headerRef = useRef(null);
  const logoRef = useRef(null);
  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const ctx = useRef();

  const fontStyles = {
    heading: 'font-syne font-bold tracking-tight',
    navItem: 'font-syne font-normal tracking-normal',
    mobileNavItem: 'font-syne font-medium tracking-wide'
  };

  useLayoutEffect(() => {
    ctx.current = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        immediateRender: false
      });

      gsap.from([logoRef.current, navRef.current?.querySelectorAll('li')], {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        delay: 0.3,
        ease: "back.out(1.2)",
        immediateRender: false
      });

      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "max",
        onUpdate: (self) => {
          if (!headerRef.current) return;
          gsap.to(headerRef.current, {
            y: self.scroll() > 100 ? (self.direction === 1 ? -100 : 0) : 0,
            duration: 0.5,
            ease: "power2.out"
          });
        }
      });
    }, headerRef);

    return () => ctx.current?.revert();
  }, []);

  const toggleMenu = () => {
    if (isMenuOpen) {
      gsap.to(mobileMenuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.inOut",
        onComplete: () => setIsMenuOpen(false)
      });
    } else {
      setIsMenuOpen(true);
      gsap.fromTo(mobileMenuRef.current,
        { height: 0, opacity: 0 },
        { 
          height: "auto", 
          opacity: 1,
          duration: 0.4,
          ease: "power2.out"
        }
      );
    }
  };

  const navLinks = ['Home', 'About', 'Services', 'Resume', 'Projects', 'Contact'];

  return (
    <header 
      ref={headerRef}
      className="fixed w-full top-0 left-0 z-50 bg-white/90 backdrop-blur-md shadow-sm"
    >
      {/* Desktop Container (padding large conservé) */}
      <div className="hidden md:block">
        <div className="container mx-auto px-[100px] py-[40px]">
          <div className="flex items-center justify-between">
            <motion.div
              ref={logoRef}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a 
                href="#" 
                className={`${fontStyles.heading} text-2xl text-gray-900`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveLink('Home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                ILYASS
              </a>
            </motion.div>

            <nav ref={navRef}>
              <ul className="flex space-x-6">
                {navLinks.map((link) => (
                  <motion.li
                    key={link}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <a
                      href={`#${link.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveLink(link);
                        document.getElementById(link.toLowerCase())?.scrollIntoView({
                          behavior: 'smooth'
                        });
                      }}
                      className={`${fontStyles.navItem} relative py-2 px-1 text-gray-600 hover:text-gray-900 transition-colors ${
                        activeLink === link ? 'text-gray-900' : ''
                      }`}
                    >
                      {link}
                      {activeLink === link && (
                        <motion.span
                          layoutId="underline"
                          className="absolute left-0 bottom-0 w-full h-0.5 bg-gray-900"
                          initial={false}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        />
                      )}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* Mobile Container (padding réduit) */}
      <div className="md:hidden">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              ref={logoRef}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a 
                href="#" 
                className={`${fontStyles.heading} text-xl text-gray-900`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveLink('Home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                ILYASS
              </a>
            </motion.div>

            <motion.button
              className="p-2 rounded-md text-gray-700 focus:outline-none"
              onClick={toggleMenu}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {!isMenuOpen ? (
                  <motion.svg
                    key="open"
                    className="w-6 h-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    initial={{ rotate: 0 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </motion.svg>
                ) : (
                  <motion.svg
                    key="close"
                    className="w-6 h-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </motion.svg>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                ref={mobileMenuRef}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white overflow-hidden"
              >
                <nav className="px-2 py-4 space-y-3">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link}
                      href={`#${link.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveLink(link);
                        toggleMenu();
                        document.getElementById(link.toLowerCase())?.scrollIntoView({
                          behavior: 'smooth'
                        });
                      }}
                      className={`${fontStyles.mobileNavItem} block px-4 py-3 rounded-md text-base ${
                        activeLink === link 
                          ? 'bg-gray-100 text-gray-900' 
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {link}
                    </motion.a>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Header;