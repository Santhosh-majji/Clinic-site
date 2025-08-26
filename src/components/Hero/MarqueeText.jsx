import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

const MarqueeText = ({ darkMode }) => {
  const highlights = [
    { text: '24/7 Emergency Support', icon: '🚨' },
    { text: 'Board-Certified Doctors', icon: '👨‍⚕️' },
    { text: 'Premium Healthcare', icon: '💎' },
    { text: 'Advanced Equipment', icon: '🏥' },
    { text: 'Same-Day Appointments', icon: '📅' },
    { text: 'Insurance Accepted', icon: '💳' },
    { text: 'Digital Health Records', icon: '📋' },
    { text: 'Telemedicine Available', icon: '💻' },
  ];

  return (
    <Box
      sx={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        overflow: 'hidden',
        background: darkMode
          ? 'linear-gradient(90deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.95))'
          : 'linear-gradient(90deg, rgba(255, 255, 255, 0.95), rgba(240, 253, 250, 0.95))',
        backdropFilter: 'blur(20px)',
        borderTop: `2px solid ${darkMode ? 'rgba(20, 184, 166, 0.3)' : 'rgba(20, 184, 166, 0.2)'}`,
        py: 3,
        zIndex: 10,
        boxShadow: darkMode 
          ? '0 -10px 30px rgba(0, 0, 0, 0.3)'
          : '0 -10px 30px rgba(20, 184, 166, 0.1)',
      }}
    >
      <motion.div
        animate={{
          x: [0, -2000],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          display: 'flex',
          alignItems: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        {[...highlights, ...highlights, ...highlights].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            style={{ display: 'inline-flex', alignItems: 'center' }}
          >
            <Typography
              variant="body1"
              sx={{
                color: darkMode ? '#e2e8f0' : '#1e293b',
                fontWeight: 600,
                fontSize: '1.1rem',
                fontFamily: 'Poppins, sans-serif',
                mx: 4,
                display: 'inline-flex',
                alignItems: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: '#14b8a6',
                },
              }}
            >
              <motion.span
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
                style={{
                  fontSize: '1.5rem',
                  marginRight: '12px',
                  display: 'inline-block',
                }}
              >
                {item.icon}
              </motion.span>
              <Box
                component="span"
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #14b8a6, #06b6d4)',
                  mr: 2,
                  boxShadow: '0 0 10px rgba(20, 184, 166, 0.5)',
                  animation: 'pulse 2s infinite',
                  '@keyframes pulse': {
                    '0%': {
                      boxShadow: '0 0 0 0 rgba(20, 184, 166, 0.7)',
                    },
                    '70%': {
                      boxShadow: '0 0 0 10px rgba(20, 184, 166, 0)',
                    },
                    '100%': {
                      boxShadow: '0 0 0 0 rgba(20, 184, 166, 0)',
                    },
                  },
                }}
              />
              {item.text}
            </Typography>
          </motion.div>
        ))}
      </motion.div>
      
      {/* Floating Medical Icons */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {['🩺', '💊', '🏥', '⚕️', '🔬'].map((icon, index) => (
          <motion.div
            key={index}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3 + index,
              repeat: Infinity,
              delay: index * 0.5,
            }}
            style={{
              position: 'absolute',
              left: `${20 + index * 15}%`,
              top: '50%',
              fontSize: '1.2rem',
              transform: 'translateY(-50%)',
            }}
          >
            {icon}
          </motion.div>
        ))}
      </Box>
    </Box>
  );
};

export default MarqueeText;