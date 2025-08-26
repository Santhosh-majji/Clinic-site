import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import { 
  LocalHospital, 
  Favorite, 
  Psychology, 
  Healing, 
  MedicalServices,
  HealthAndSafety 
} from '@mui/icons-material';

const FloatingIcons = ({ darkMode }) => {
  const icons = [
    { 
      icon: <LocalHospital />, 
      color: '#14b8a6', 
      position: { top: '15%', left: '8%' },
      delay: 0 
    },
    { 
      icon: <Favorite />, 
      color: '#ef4444', 
      position: { top: '25%', right: '12%' },
      delay: 0.5 
    },
    { 
      icon: <Psychology />, 
      color: '#8b5cf6', 
      position: { bottom: '30%', left: '5%' },
      delay: 1 
    },
    { 
      icon: <Healing />, 
      color: '#06b6d4', 
      position: { bottom: '20%', right: '8%' },
      delay: 1.5 
    },
    { 
      icon: <MedicalServices />, 
      color: '#10b981', 
      position: { top: '45%', left: '3%' },
      delay: 2 
    },
    { 
      icon: <HealthAndSafety />, 
      color: '#f59e0b', 
      position: { top: '60%', right: '5%' },
      delay: 2.5 
    },
  ];

  const floatingVariants = {
    animate: {
      y: [-20, 20, -20],
      rotate: [0, 5, -5, 0],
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
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 2 + item.delay,
            duration: 0.6,
            type: 'spring',
            stiffness: 200,
          }}
          variants={floatingVariants}
          animate="animate"
          style={{
            position: 'absolute',
            zIndex: 1,
            ...item.position,
          }}
        >
          <Box
            sx={{
              width: { xs: 50, md: 60 },
              height: { xs: 50, md: 60 },
              background: darkMode
                ? `rgba(${item.color === '#14b8a6' ? '20, 184, 166' : 
                    item.color === '#ef4444' ? '239, 68, 68' :
                    item.color === '#8b5cf6' ? '139, 92, 246' :
                    item.color === '#06b6d4' ? '6, 182, 212' :
                    item.color === '#10b981' ? '16, 185, 129' :
                    '245, 158, 11'}, 0.15)`
                : `rgba(${item.color === '#14b8a6' ? '20, 184, 166' : 
                    item.color === '#ef4444' ? '239, 68, 68' :
                    item.color === '#8b5cf6' ? '139, 92, 246' :
                    item.color === '#06b6d4' ? '6, 182, 212' :
                    item.color === '#10b981' ? '16, 185, 129' :
                    '245, 158, 11'}, 0.2)`,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              cursor: 'pointer',
              '&:hover': {
                transform: 'scale(1.1)',
                transition: 'transform 0.3s ease',
              },
            }}
          >
            <Box sx={{ color: item.color, fontSize: { xs: '1.2rem', md: '1.5rem' } }}>
              {item.icon}
            </Box>
          </Box>
        </motion.div>
      ))}
    </>
  );
};

export default FloatingIcons;