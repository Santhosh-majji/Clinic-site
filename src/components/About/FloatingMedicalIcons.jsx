import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import { 
  LocalHospital, 
  Favorite, 
  MedicalServices
} from '@mui/icons-material';

const FloatingMedicalIcons = ({ darkMode }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const icons = [
    { 
      icon: <LocalHospital />, 
      color: '#14b8a6', 
      position: { top: '15%', left: '8%' },
      size: 50,
      followIntensity: 0.3
    },
    { 
      icon: <Favorite />, 
      color: '#ef4444', 
      position: { top: '25%', right: '10%' },
      size: 45,
      followIntensity: 0.5
    },
    { 
      icon: <MedicalServices />, 
      color: '#06b6d4', 
      position: { bottom: '20%', left: '5%' },
      size: 48,
      followIntensity: 0.4
    },
  ];

  const floatingVariants = {
    animate: {
      y: [-20, 20, -20],
      rotate: [-5, 5, -5],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <>
      {icons.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 0.4, 
            scale: 1,
            x: mousePosition.x * item.followIntensity,
            y: mousePosition.y * item.followIntensity,
          }}
          transition={{
            delay: 1 + index * 0.5,
            duration: 0.8,
            type: 'spring',
            stiffness: 100,
          }}
          variants={floatingVariants}
          animate="animate"
          style={{
            position: 'absolute',
            zIndex: 0,
            ...item.position,
          }}
        >
          <Box
            sx={{
              width: item.size,
              height: item.size,
              background: darkMode
                ? `rgba(${item.color === '#14b8a6' ? '20, 184, 166' : 
                    item.color === '#ef4444' ? '239, 68, 68' :
                    '6, 182, 212'}, 0.15)`
                : `rgba(${item.color === '#14b8a6' ? '20, 184, 166' : 
                    item.color === '#ef4444' ? '239, 68, 68' :
                    '6, 182, 212'}, 0.2)`,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(15px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <Box 
              sx={{ 
                color: item.color, 
                fontSize: `${item.size * 0.5}px`,
                opacity: 0.9
              }}
            >
              {item.icon}
            </Box>
          </Box>
        </motion.div>
      ))}
    </>
  );
};

export default FloatingMedicalIcons;