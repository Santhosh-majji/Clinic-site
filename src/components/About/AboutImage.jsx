import React, { useState } from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';

const AboutImage = ({ darkMode }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <Box
      sx={{
        position: 'relative',
        height: { xs: '400px', md: '500px' },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Glassmorphism Container */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          maxWidth: '450px',
          background: darkMode
            ? 'rgba(30, 41, 59, 0.4)'
            : 'rgba(255, 255, 255, 0.4)',
          backdropFilter: 'blur(20px)',
          borderRadius: '32px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
      >
        {/* Main Image with Parallax */}
        <motion.img
          src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          alt="Professional medical team"
          animate={{
            x: mousePosition.x,
            y: mousePosition.y,
          }}
          transition={{ type: 'spring', stiffness: 150, damping: 15 }}
          style={{
            width: '90%',
            height: '90%',
            borderRadius: '24px',
            objectFit: 'cover',
            position: 'absolute',
            top: '5%',
            left: '5%',
            filter: darkMode ? 'brightness(0.9)' : 'brightness(1.1)',
            boxShadow: darkMode
              ? '0 25px 50px rgba(0, 0, 0, 0.4)'
              : '0 25px 50px rgba(0, 0, 0, 0.15)',
          }}
        />

        {/* Gradient Overlay */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(45deg, rgba(20, 184, 166, 0.1) 0%, transparent 50%, rgba(6, 182, 212, 0.1) 100%)',
            borderRadius: '32px',
            pointerEvents: 'none',
          }}
        />
      </motion.div>

      {/* Background Decorative Elements */}
      <Box
        sx={{
          position: 'absolute',
          width: '110%',
          height: '110%',
          border: '1px solid rgba(20, 184, 166, 0.15)',
          borderRadius: '40px',
          zIndex: -1,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '120%',
          height: '120%',
          border: '1px solid rgba(20, 184, 166, 0.08)',
          borderRadius: '48px',
          zIndex: -2,
        }}
      />
    </Box>
  );
};

export default AboutImage;