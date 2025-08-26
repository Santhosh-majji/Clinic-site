import React from 'react';
import { Button } from '@mui/material';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';

const StyledButton = styled(Button)(({ darkMode }) => ({
  background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 50%, #0ea5e9 100%)',
  backgroundSize: '200% 200%',
  color: 'white',
  fontWeight: 700,
  padding: '16px 40px',
  borderRadius: '50px',
  textTransform: 'none',
  fontSize: '1.1rem',
  fontFamily: 'Poppins, sans-serif',
  position: 'relative',
  overflow: 'hidden',
  border: 'none',
  boxShadow: '0 8px 30px rgba(20, 184, 166, 0.4)',
  animation: 'gradientShift 3s ease-in-out infinite',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 40px rgba(20, 184, 166, 0.6)',
    backgroundPosition: '100% 0',
  },
  '@keyframes gradientShift': {
    '0%, 100%': { backgroundPosition: '0% 50%' },
    '50%': { backgroundPosition: '100% 50%' },
  },
}));

const AnimatedCTAButton = ({ children, darkMode, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <StyledButton darkMode={darkMode} onClick={onClick}>
        {children}
      </StyledButton>
    </motion.div>
  );
};

export default AnimatedCTAButton;