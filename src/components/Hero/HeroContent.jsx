import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import PrimaryButton from '../UI/PrimaryButton';
import SecondaryButton from '../UI/SecondaryButton';

const HeroContent = ({ darkMode }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  };

  const headlineVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const subtextVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const buttonVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Stack spacing={5}>
        <motion.div variants={headlineVariants}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.8rem', md: '4rem', lg: '4.5rem' },
              fontWeight: 800,
              lineHeight: 1.1,
              background: darkMode
                ? 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 50%, #0ea5e9 100%)'
                : 'linear-gradient(135deg, #0d9488 0%, #0891b2 50%, #0284c7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'Poppins, sans-serif',
              mb: 2,
            }}
          >
            Premium Healthcare
            <br />
            <Box component="span" sx={{ fontSize: '0.85em', fontWeight: 600 }}>
              For Your Family
            </Box>
          </Typography>
        </motion.div>

        <motion.div variants={subtextVariants}>
          <Typography
            variant="h5"
            sx={{
              color: darkMode ? '#cbd5e1' : '#475569',
              fontWeight: 400,
              lineHeight: 1.7,
              maxWidth: '520px',
              fontSize: { xs: '1.1rem', md: '1.3rem' },
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            Experience world-class medical care with our certified specialists,
            cutting-edge technology, and personalized treatment plans.
          </Typography>
        </motion.div>

        <motion.div variants={buttonVariants}>
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={3} 
            sx={{ mt: 4 }}
          >
            <PrimaryButton size="large">
              Book Appointment
            </PrimaryButton>
            <SecondaryButton darkMode={darkMode} size="large">
              Learn More
            </SecondaryButton>
          </Stack>
        </motion.div>

        <motion.div 
          variants={subtextVariants}
          transition={{ delay: 1.2 }}
        >
          <Box
            sx={{
              mt: 6,
              p: 3,
              background: darkMode
                ? 'rgba(30, 41, 59, 0.3)'
                : 'rgba(255, 255, 255, 0.4)',
              backdropFilter: 'blur(10px)',
              borderRadius: 3,
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: darkMode ? '#94a3b8' : '#64748b',
                fontWeight: 500,
                textAlign: 'center',
                fontSize: '0.9rem',
              }}
            >
              ✨ Trusted by 10,000+ patients • 4.9★ rating • ISO certified facility
            </Typography>
          </Box>
        </motion.div>
      </Stack>
    </motion.div>
  );
};

export default HeroContent;