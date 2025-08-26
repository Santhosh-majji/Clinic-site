import React from 'react';
import { Button } from '@mui/material';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';

const StyledButton = styled(Button)(({ darkMode, size }) => ({
  background: 'transparent',
  color: darkMode ? '#e2e8f0' : '#1e293b',
  fontWeight: 600,
  padding: size === 'large' ? '16px 40px' : '12px 32px',
  borderRadius: '50px',
  textTransform: 'none',
  fontSize: size === 'large' ? '1.1rem' : '1rem',
  fontFamily: 'Poppins, sans-serif',
  minWidth: size === 'large' ? '180px' : 'auto',
  border: `2px solid ${darkMode ? '#475569' : '#cbd5e1'}`,
  '&:hover': {
    background: darkMode 
      ? 'rgba(20, 184, 166, 0.1)' 
      : 'rgba(20, 184, 166, 0.05)',
    borderColor: '#14b8a6',
    color: '#14b8a6',
    transform: 'translateY(-3px)',
    boxShadow: '0 6px 20px rgba(20, 184, 166, 0.2)',
  },
}));

const SecondaryButton = ({ children, onClick, darkMode, size, ...props }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <StyledButton onClick={onClick} darkMode={darkMode} size={size} {...props}>
        {children}
      </StyledButton>
    </motion.div>
  );
};

export default SecondaryButton;