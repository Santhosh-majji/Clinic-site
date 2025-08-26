import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { motion } from 'framer-motion';

const DoctorCard = ({ doctor, darkMode, index }) => {
  const cardVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
        delay: index * 0.1,
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Box
        sx={{
          background: darkMode
            ? 'rgba(30, 41, 59, 0.6)'
            : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          p: 4,
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: darkMode
            ? '0 10px 30px rgba(0, 0, 0, 0.3)'
            : '0 10px 30px rgba(0, 0, 0, 0.1)',
          '&:hover': {
            boxShadow: darkMode
              ? '0 20px 60px rgba(20, 184, 166, 0.2)'
              : '0 20px 60px rgba(20, 184, 166, 0.15)',
          },
        }}
      >
        {/* Doctor Image */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Box
            sx={{
              position: 'relative',
              mb: 3,
              display: 'inline-block',
            }}
          >
            <Box
              component="img"
              src={doctor.image}
              alt={doctor.name}
              sx={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '4px solid transparent',
                background: 'linear-gradient(135deg, #14b8a6, #06b6d4)',
                backgroundClip: 'padding-box',
                boxShadow: '0 0 30px rgba(20, 184, 166, 0.4)',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                top: -4,
                left: -4,
                right: -4,
                bottom: -4,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #14b8a6, #06b6d4)',
                zIndex: -1,
                opacity: 0.3,
                animation: 'pulse 2s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%, 100%': { transform: 'scale(1)', opacity: 0.3 },
                  '50%': { transform: 'scale(1.1)', opacity: 0.5 },
                },
              }}
            />
          </Box>
        </motion.div>

        {/* Doctor Info */}
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: darkMode ? '#e2e8f0' : '#1e293b',
            mb: 1,
            fontFamily: 'Poppins, sans-serif',
            fontSize: '1.3rem',
          }}
        >
          {doctor.name}
        </Typography>

        <Typography
          variant="h6"
          sx={{
            color: '#14b8a6',
            fontWeight: 600,
            mb: 2,
            fontSize: '1rem',
          }}
        >
          {doctor.specialization}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: darkMode ? '#94a3b8' : '#64748b',
            lineHeight: 1.6,
            mb: 3,
            fontSize: '0.9rem',
            minHeight: '60px',
          }}
        >
          {doctor.bio}
        </Typography>

        {/* Book Appointment Button */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Button
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
              color: 'white',
              fontWeight: 600,
              padding: '10px 24px',
              borderRadius: '50px',
              textTransform: 'none',
              fontSize: '0.9rem',
              fontFamily: 'Poppins, sans-serif',
              boxShadow: '0 4px 20px rgba(20, 184, 166, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #0d9488 0%, #0891b2 100%)',
                boxShadow: '0 8px 30px rgba(20, 184, 166, 0.4)',
              },
            }}
          >
            Book Appointment
          </Button>
        </motion.div>
      </Box>
    </motion.div>
  );
};

export default DoctorCard;