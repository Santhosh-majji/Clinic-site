import React, { useState } from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { motion } from 'framer-motion';

const ServiceCard = ({ service, darkMode, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  const cardVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
        delay: index * 0.15,
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ 
        y: -15,
        transition: { type: 'spring', stiffness: 400, damping: 25 }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <Box
        sx={{
          position: 'relative',
          height: '450px',
          background: darkMode
            ? 'linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.8))'
            : 'linear-gradient(145deg, rgba(255, 255, 255, 0.95), rgba(248, 250, 252, 0.9))',
          backdropFilter: 'blur(25px)',
          borderRadius: '28px',
          border: isHovered 
            ? `3px solid ${service.color}` 
            : `1px solid ${service.color}30`,
          overflow: 'hidden',
          cursor: 'pointer',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: isHovered
            ? `0 30px 60px ${service.color}25, 0 0 0 1px ${service.color}20`
            : darkMode
              ? '0 15px 35px rgba(0, 0, 0, 0.2)'
              : '0 15px 35px rgba(0, 0, 0, 0.08)',
        }}
      >
        {/* Animated Background Gradient */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '50%',
            background: `linear-gradient(135deg, ${service.color}15 0%, ${service.color}05 100%)`,
            opacity: isHovered ? 1 : 0.7,
            transition: 'opacity 0.4s ease',
          }}
        />

        {/* Premium Image Section */}
        <Box
          sx={{
            position: 'relative',
            height: '240px',
            overflow: 'hidden',
            borderRadius: '24px 24px 0 0',
          }}
        >
          <motion.div
            animate={{
              scale: isHovered ? 1.08 : 1,
            }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Box
              component="img"
              src={service.image}
              alt={service.title}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: isHovered ? 'brightness(1.1) saturate(1.1)' : 'brightness(1)',
                transition: 'filter 0.4s ease',
              }}
            />
          </motion.div>

          {/* Premium Overlay */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: `linear-gradient(135deg, ${service.color}20 0%, transparent 50%, ${service.color}10 100%)`,
            }}
          />

          {/* Floating Icon */}
          <motion.div
            animate={{
              y: isHovered ? -5 : 0,
              rotate: isHovered ? 5 : 0,
            }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <Box
              sx={{
                position: 'absolute',
                top: 20,
                right: 20,
                width: 60,
                height: 60,
                borderRadius: '18px',
                background: `linear-gradient(135deg, ${service.color}, ${service.color}CC)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.8rem',
                boxShadow: `0 8px 25px ${service.color}40`,
                backdropFilter: 'blur(10px)',
              }}
            >
              {service.icon}
            </Box>
          </motion.div>

          {/* Service Category Chip */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 20,
              left: 20,
            }}
          >
            <Chip
              label="Premium Care"
              sx={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                color: service.color,
                fontWeight: 700,
                fontSize: '0.8rem',
                border: `1px solid ${service.color}30`,
              }}
            />
          </Box>
        </Box>

        {/* Content Section */}
        <Box sx={{ p: 4, height: '210px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {/* Title with Animation */}
          <motion.div
            animate={{
              x: isHovered ? 5 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                color: darkMode ? '#e2e8f0' : '#1e293b',
                mb: 3,
                fontFamily: 'Poppins, sans-serif',
                fontSize: '1.4rem',
                lineHeight: 1.3,
                letterSpacing: '-0.02em',
                textAlign: 'center',
              }}
            >
              {service.title}
            </Typography>
          </motion.div>

          {/* Description */}
          <Typography
            variant="body1"
            sx={{
              color: darkMode ? '#94a3b8' : '#64748b',
              lineHeight: 1.6,
              fontSize: '1rem',
              textAlign: 'center',
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {service.description}
          </Typography>
        </Box>

        {/* Premium Glow Effect */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.6 : 0,
          }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'absolute',
            top: -2,
            left: -2,
            right: -2,
            bottom: -2,
            background: `linear-gradient(135deg, ${service.color}40, transparent, ${service.color}40)`,
            borderRadius: '30px',
            zIndex: -1,
            filter: 'blur(8px)',
          }}
        />
      </Box>
    </motion.div>
  );
};

export default ServiceCard;