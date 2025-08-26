import React from 'react';
import { Button } from '@mui/material';
import { motion } from 'framer-motion';
import { styled } from '@mui/material/styles';

const StyledButton = styled(Button)(({ size }) => ({
  background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
  color: 'white',
  fontWeight: 600,
  padding: size === 'large' ? '16px 40px' : '12px 32px',
  borderRadius: '50px',
  textTransform: 'none',
  fontSize: size === 'large' ? '1.1rem' : '1rem',
  fontFamily: 'Poppins, sans-serif',
  boxShadow: '0 6px 25px rgba(20, 184, 166, 0.4)',
  border: 'none',
  minWidth: size === 'large' ? '200px' : 'auto',
  '&:hover': {
    background: 'linear-gradient(135deg, #0d9488 0%, #0891b2 100%)',
    boxShadow: '0 10px 35px rgba(20, 184, 166, 0.5)',
    transform: 'translateY(-3px)',
  },
}));

const PrimaryButton = ({ children, onClick, size, ...props }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <StyledButton onClick={onClick} size={size} {...props}>
        {children}
      </StyledButton>
    </motion.div>
  );
};

export default PrimaryButton;