import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

const HeroSection = () => {
  const nameRef = useRef(null);
  const rolesRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef();
  const pointsRef = useRef([]);
  const targetRef = useRef({ x: 0, y: 0 });

  const cssFont={
    fontFamily: "Syne, sans-serif"
  }

  useEffect(() => {
    // Animations GSAP existantes
    if (nameRef.current) {
      gsap.from(nameRef.current.children, {
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        delay: 0.3
      });
    }

    if (rolesRef.current) {
      gsap.from(rolesRef.current.children, {
        x: -30,
        opacity: 2,
        stagger: 0.15,
        duration: 0.8,
        ease: "back.out(1.7)",
        delay: 1
      });
    }

    // Initialisation des particules
    const initParticles = () => {
      const container = canvasRef.current.parentElement;
      const width = container.clientWidth;
      const height = container.clientHeight;
      
      canvasRef.current.width = width;
      canvasRef.current.height = height;

      // Densité réduite pour plus de fluidité
      const points = [];
      const cols = Math.floor(width / 60); // Moins de colonnes
      const rows = Math.floor(height / 60); // Moins de lignes

      for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
          points.push({
            x: x * (width / cols) + Math.random() * (width / cols),
            originX: x * (width / cols),
            y: y * (height / rows) + Math.random() * (height / rows),
            originY: y * (height / rows),
            active: 0,
            closest: []
          });
        }
      }

      // Connexions entre points
      points.forEach((p1) => {
        const closest = [];
        points.forEach((p2) => {
          if (p1 !== p2) {
            const dist = getDistance(p1, p2);
            if (dist < 10000) { // Distance de connexion réduite
              closest.push({ point: p2, distance: dist });
            }
          }
        });
        // Trier par distance et garder les 3 plus proches
        p1.closest = closest.sort((a, b) => a.distance - b.distance).slice(0, 3).map(item => item.point);
      });

      pointsRef.current = points;
      
      // Animation plus lente des points
      points.forEach(p => {
        gsap.to(p, {
          x: p.originX + (Math.random() * 40 - 20),
          y: p.originY + (Math.random() * 40 - 20),
          duration: 8 + Math.random() * 5, // Durée augmentée
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true
        });
      });
    };

    // Animation principale
    const animate = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // Dessiner les connexions
      ctx.strokeStyle = 'rgba(37, 60, 72, 0.48)';
      ctx.lineWidth = 0.8;
      
      pointsRef.current.forEach(point => {
        const distance = getDistance(targetRef.current, point);
        point.active = Math.max(0, 0.4 - (distance / 100000)); // Activation plus progressive

        if (point.active > 0) {
          point.closest.forEach(closestPoint => {
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(closestPoint.x, closestPoint.y);
            ctx.stroke();
          });

          // Dessiner les points
          ctx.beginPath();
          ctx.arc(point.x, point.y, 1 + point.active * 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(156, 217, 249, ${point.active * 0.7})`;
          ctx.fill();
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    // Suivi de la souris
    const handleMouseMove = (e) => {
      const rect = canvasRef.current.getBoundingClientRect();
      targetRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };

    // Fonction utilitaire
    const getDistance = (p1, p2) => {
      return Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2);
    };

    // Initialisation
    initParticles();
    animate();
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      gsap.globalTimeline.clear(); // Nettoyer les animations GSAP
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className='relative bg-[#E5EAEE] mt-[100px] rounded-3xl w-full h-auto min-h-[70vh] md:min-h-[80vh] lg:min-h-[70vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 max-xs:mt-[30px] overflow-hidden'
    >
      {/* Canvas pour les particules (en arrière-plan) */}
      <canvas
        ref={canvasRef}
        className="absolute  inset-0 w-full h-full pointer-events-none"
      />

      {/* Contenu par-dessus */}
      <div className="relative z-10 w-full max-w-6xl">
        <div 
          style={{ fontFamily: "'Syne', sans-serif" }}
          ref={nameRef}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-6 mb-8 md:mb-12 max-xs:gap-y-4"
        >
          <motion.span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-black whitespace-nowrap">
            I'M
          </motion.span>
          
          <motion.span
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold whitespace-nowrap"
            style={{
              WebkitTextStroke: '2px #4a5568',
              color: 'transparent',
              display: 'inline-block'
            }}
            initial={{ WebkitTextStrokeWidth: '0px', scale: 0.8 }}
            animate={{ WebkitTextStrokeWidth: '2px', scale: 1 }}
            whileHover={{
              scale: 1.05,
              textShadow: '0 0 10px rgba(74, 85, 104, 0.5)',
              transition: { duration: 0.3 }
            }}
          >
            ILYASS
          </motion.span>
          
          <motion.span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-black whitespace-nowrap">
            ELARABI
          </motion.span>
        </div>

           {/* Canvas pour les particules (en arrière-plan) */}
        
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="bg-[#8589890f] w-auto rounded-lg shadow-sm py-4 px-6 max-w-xl mx-auto"
        >
          <ul ref={rolesRef} className='flex ml-12 justify-center items-center gap-4 sm:gap-10 max-xs:ml-12'>
            {["Front End ", "Back End  ", "Database  "].map((role, index) => (
              <motion.li 
                key={index}
                className="text-sm sm:text-base md:text-lg font-medium text-gray-500 hover:text-gray-800 transition-colors cursor-default flex items-center whitespace-nowrap"
              >
                <span className='w-2 h-2 rounded-full bg-slate-400 mr-2'></span>
                {role}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HeroSection;


