import React, { useState, useEffect } from 'react';
import { Typography } from '@mui/material';
import { motion } from 'framer-motion';

const TypewriterText = ({ darkMode }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = 'Caring. Healing. Innovating.';

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  return (
    <Typography
      variant="h5"
      sx={{
        fontSize: { xs: '1.2rem', md: '1.5rem' },
        fontWeight: 600,
        color: '#14b8a6',
        fontFamily: 'Poppins, sans-serif',
        letterSpacing: '2px',
        mb: 6,
        minHeight: '2rem',
      }}
    >
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        style={{
          borderRight: '2px solid #14b8a6',
          paddingRight: '2px',
          marginLeft: '2px',
        }}
      >
        |
      </motion.span>
    </Typography>
  );
};

export default TypewriterText;