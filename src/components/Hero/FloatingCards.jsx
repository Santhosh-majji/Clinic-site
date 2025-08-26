import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import { Star, People, AccessTime } from '@mui/icons-material';

const FloatingCards = ({ darkMode }) => {
  const cards = [
    {
      icon: <Star sx={{ color: '#fbbf24' }} />,
      value: '4.9',
      label: 'Rating',
      position: { top: '20%', left: '5%' },
    },
    {
      icon: <People sx={{ color: '#14b8a6' }} />,
      value: '10K+',
      label: 'Patients',
      position: { top: '60%', right: '5%' },
    },
    {
      icon: <AccessTime sx={{ color: '#06b6d4' }} />,
      value: '24/7',
      label: 'Available',
      position: { bottom: '20%', left: '10%' },
    },
  ];

  return (
    <>
      {cards.map((card, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 1 + index * 0.2,
            duration: 0.5,
            type: 'spring',
            stiffness: 200,
          }}
          whileHover={{ scale: 1.1 }}
          style={{
            position: 'absolute',
            zIndex: 2,
            ...card.position,
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 2,
              background: darkMode
                ? 'rgba(30, 41, 59, 0.8)'
                : 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: 3,
              textAlign: 'center',
              minWidth: '80px',
            }}
          >
            <Box sx={{ mb: 1 }}>{card.icon}</Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: darkMode ? '#e2e8f0' : '#1e293b',
                fontSize: '1rem',
              }}
            >
              {card.value}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: darkMode ? '#94a3b8' : '#64748b',
                fontSize: '0.7rem',
              }}
            >
              {card.label}
            </Typography>
          </Paper>
        </motion.div>
      ))}
    </>
  );
};

export default FloatingCards;