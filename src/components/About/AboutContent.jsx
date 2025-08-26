import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import PrimaryButton from '../UI/PrimaryButton';

const AboutContent = ({ darkMode }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Stack spacing={4}>
        {/* Main Heading */}
        <motion.div variants={itemVariants}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.2rem', md: '2.8rem', lg: '3.2rem' },
              fontWeight: 800,
              lineHeight: 1.2,
              color: darkMode ? '#e2e8f0' : '#1e293b',
              fontFamily: 'Poppins, sans-serif',
              mb: 1,
            }}
          >
            Your Health,
            <br />
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Our Priority
            </Box>
          </Typography>
        </motion.div>

        {/* Subheading */}
        <motion.div variants={itemVariants}>
          <Typography
            variant="h6"
            sx={{
              color: '#14b8a6',
              fontWeight: 600,
              fontSize: '1.1rem',
              fontFamily: 'Poppins, sans-serif',
              letterSpacing: '0.5px',
            }}
          >
            Trusted healthcare excellence for over 15 years
          </Typography>
        </motion.div>

        {/* Body Text */}
        <motion.div variants={itemVariants}>
          <Typography
            variant="body1"
            sx={{
              color: darkMode ? '#cbd5e1' : '#475569',
              fontSize: { xs: '1rem', md: '1.1rem' },
              lineHeight: 1.7,
              fontWeight: 400,
              maxWidth: '520px',
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            At MediCare Clinic, we combine cutting-edge medical technology with 
            compassionate care to deliver exceptional healthcare services. Our team 
            of certified specialists is dedicated to providing personalized treatment 
            plans that prioritize your well-being and recovery. With state-of-the-art 
            facilities and a patient-first approach, we ensure every visit exceeds 
            your expectations.
          </Typography>
        </motion.div>

        {/* CTA Button */}
        <motion.div 
          variants={itemVariants}
          transition={{ delay: 0.8 }}
        >
          <Box sx={{ mt: 3 }}>
            <PrimaryButton size="large">
              Book Appointment
            </PrimaryButton>
          </Box>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div 
          variants={itemVariants}
          transition={{ delay: 1 }}
        >
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={4} 
            sx={{ mt: 4 }}
          >
            <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: '#14b8a6',
                  fontFamily: 'Poppins, sans-serif',
                }}
              >
                15+
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: darkMode ? '#94a3b8' : '#64748b',
                  fontWeight: 500,
                }}
              >
                Years Experience
              </Typography>
            </Box>
            <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: '#14b8a6',
                  fontFamily: 'Poppins, sans-serif',
                }}
              >
                10K+
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: darkMode ? '#94a3b8' : '#64748b',
                  fontWeight: 500,
                }}
              >
                Happy Patients
              </Typography>
            </Box>
            <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: '#14b8a6',
                  fontFamily: 'Poppins, sans-serif',
                }}
              >
                50+
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: darkMode ? '#94a3b8' : '#64748b',
                  fontWeight: 500,
                }}
              >
                Expert Doctors
              </Typography>
            </Box>
          </Stack>
        </motion.div>
      </Stack>
    </motion.div>
  );
};

export default AboutContent;