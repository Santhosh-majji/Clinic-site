import React from 'react';
import { Button } from '@mui/material';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';

const StyledButton = styled(Button)(({ darkMode }) => ({
  background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
  color: 'white',
  fontWeight: 700,
  padding: '16px 40px',
  borderRadius: '50px',
  textTransform: 'none',
  fontSize: '1.1rem',
  fontFamily: 'Poppins, sans-serif',
  position: 'relative',
  overflow: 'hidden',
  border: '2px solid transparent',
  backgroundClip: 'padding-box',
  boxShadow: '0 8px 30px rgba(20, 184, 166, 0.4)',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 40px rgba(20, 184, 166, 0.6)',
  },
}));

const AnimatedCTAButton = ({ darkMode }) => {
  const pulseVariants = {
    animate: {
      boxShadow: [
        '0 8px 30px rgba(20, 184, 166, 0.4)',
        '0 8px 40px rgba(20, 184, 166, 0.6)',
        '0 8px 30px rgba(20, 184, 166, 0.4)',
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <motion.div
      variants={pulseVariants}
      animate="animate"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <StyledButton darkMode={darkMode}>
        Book Your Appointment
      </StyledButton>
    </motion.div>
  );
};

export default AnimatedCTAButton;