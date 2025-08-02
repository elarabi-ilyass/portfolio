import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const requestRef = useRef();
  const pointsRef = useRef([]);
  const targetRef = useRef({ x: 0, y: 0 });
  const animateHeaderRef = useRef(true);
  
  const [dimensions, setDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0
  });

  // Initialize the effect
  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
      initPoints();
    };

    const handleScroll = () => {
      animateHeaderRef.current = document.body.scrollTop > dimensions.height ? false : true;
    };

    const handleMouseMove = (e) => {
      targetRef.current = {
        x: e.clientX || e.touches?.[0]?.clientX || window.innerWidth / 2,
        y: e.clientY || e.touches?.[0]?.clientY || window.innerHeight / 2
      };
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleMouseMove);

    initPoints();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleMouseMove);
      cancelAnimationFrame(requestRef.current);
    };
  }, [dimensions]);

  const initPoints = () => {
    const { width, height } = dimensions;
    if (!width || !height) return;

    const points = [];
    const cols = Math.floor(width / 50);
    const rows = Math.floor(height / 50);

    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const px = x * (width / cols) + Math.random() * (width / cols);
        const py = y * (height / rows) + Math.random() * (height / rows);
        points.push({
          x: px,
          originX: px,
          y: py,
          originY: py,
          active: 0,
          closest: []
        });
      }
    }

    // Find closest points
    points.forEach((p1, i) => {
      const closest = [];
      points.forEach((p2, j) => {
        if (i !== j) {
          let placed = false;
          
          for (let k = 0; k < 5; k++) {
            if (!placed) {
              if (!closest[k]) {
                closest[k] = p2;
                placed = true;
              } else if (getDistance(p1, p2) < getDistance(p1, closest[k])) {
                closest.splice(k, 0, p2);
                placed = true;
              }
            }
          }
        }
      });
      p1.closest = closest.slice(0, 5);
    });

    pointsRef.current = points;
    
    // Start animating points
    points.forEach(p => {
      shiftPoint(p);
    });
  };

  const shiftPoint = (p) => {
    const duration = 1000 + Math.random() * 1000;
    const startTime = Date.now();
    
    const animatePoint = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      p.x = p.originX + (Math.random() * 100 - 50) * easeInOutQuad(progress);
      p.y = p.originY + (Math.random() * 100 - 50) * easeInOutQuad(progress);
      
      if (progress < 1) {
        requestAnimationFrame(animatePoint);
      } else {
        shiftPoint(p);
      }
    };
    
    animatePoint();
  };

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = dimensions;
    if (!width || !height) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    if (animateHeaderRef.current) {
      pointsRef.current.forEach(point => {
        const distance = getDistance(targetRef.current, point);
        
        // Adjust active state based on distance from mouse
        if (distance < 4000 * 4000) {
          point.active = 0.3;
        } else if (distance < 20000 * 20000) {
          point.active = 0.1;
        } else if (distance < 40000 * 40000) {
          point.active = 0.02;
        } else {
          point.active = 0;
        }

        // Draw connections
        if (point.active > 0) {
          point.closest.forEach(closestPoint => {
            ctx.beginPath();
            ctx.moveTo(point.x, point.y);
            ctx.lineTo(closestPoint.x, closestPoint.y);
            ctx.strokeStyle = `rgba(156, 217, 249, ${point.active * 0.5})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          });

          // Draw point
          ctx.beginPath();
          ctx.arc(point.x, point.y, 1 + point.active * 2, 0, 2 * Math.PI);
          ctx.fillStyle = `rgba(156, 217, 249, ${point.active})`;
          ctx.fill();
        }
      });
    }

    requestRef.current = requestAnimationFrame(animate);
  };

  // Helper functions
  const getDistance = (p1, p2) => {
    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;
    return dx * dx + dy * dy;
  };

  const easeInOutQuad = (t) => {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  };

  return (

      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        className="absolute top-0 left-0 w-full h-full"
      />

  );
};

export default ParticleBackground;