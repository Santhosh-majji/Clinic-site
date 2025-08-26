import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import { LocalHospital, Favorite, MedicalServices } from '@mui/icons-material';

const SectionDivider = ({ darkMode }) => {
  const floatingIcons = [
    { icon: <LocalHospital />, left: '15%', delay: 0 },
    { icon: <Favorite />, left: '50%', delay: 1 },
    { icon: <MedicalServices />, left: '85%', delay: 2 },
  ];

  return (
    <Box
      sx={{
        position: 'relative',
        height: '150px',
        background: darkMode
          ? 'linear-gradient(135deg, #1e293b 0%, #0f4c75 50%, #1e293b 100%)'
          : 'linear-gradient(135deg, #ffffff 0%, #f0fdfa 50%, #ffffff 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Curved SVG Divider */}
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '60px',
          fill: darkMode ? '#0f172a' : '#f8fafc',
        }}
      >
        <path d="M0,0 C300,60 900,60 1200,0 L1200,120 L0,120 Z" />
      </svg>

      {/* Floating Medical Icons */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.3, y: 0 }}
          transition={{ delay: item.delay, duration: 1 }}
          style={{
            position: 'absolute',
            top: '50%',
            left: item.left,
            transform: 'translateX(-50%)',
          }}
        >
          <motion.div
            animate={{
              y: [-10, 10, -10],
              rotate: [-5, 5, -5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
          >
            <Box
              sx={{
                width: 50,
                height: 50,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #14b8a6, #06b6d4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.5rem',
                boxShadow: '0 10px 30px rgba(20, 184, 166, 0.3)',
              }}
            >
              {item.icon}
            </Box>
          </motion.div>
        </motion.div>
      ))}

      {/* Bottom Curved SVG */}
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '60px',
          fill: darkMode ? '#1e293b' : '#f8fafc',
          transform: 'rotate(180deg)',
        }}
      >
        <path d="M0,0 C300,60 900,60 1200,0 L1200,120 L0,120 Z" />
      </svg>
    </Box>
  );
};

export default SectionDivider;