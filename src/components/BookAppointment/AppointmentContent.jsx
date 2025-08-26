import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { Phone } from '@mui/icons-material';

const AppointmentContent = ({ darkMode }) => {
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
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 800,
              lineHeight: 1.2,
              color: darkMode ? '#e2e8f0' : '#1e293b',
              fontFamily: 'Poppins, sans-serif',
              mb: 2,
            }}
          >
            Book Your{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Appointment
            </Box>
            <br />
            Today
          </Typography>
        </motion.div>

        {/* Subtitle */}
        <motion.div variants={itemVariants}>
          <Typography
            variant="h6"
            sx={{
              color: darkMode ? '#cbd5e1' : '#475569',
              fontSize: { xs: '1.1rem', md: '1.3rem' },
              fontWeight: 400,
              lineHeight: 1.6,
              maxWidth: '500px',
            }}
          >
            Your health is our priority. Book your appointment in just 30 seconds 
            and get the care you deserve from our expert medical team.
          </Typography>
        </motion.div>

        {/* Simple Medical Image */}
        <motion.div
          variants={itemVariants}
          animate={{
            y: [-5, 5, -5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            alt="Doctor appointment booking"
            sx={{
              width: { xs: '100%', md: '400px' },
              height: { xs: '250px', md: '300px' },
              borderRadius: '24px',
              objectFit: 'cover',
              boxShadow: darkMode
                ? '0 20px 40px rgba(0, 0, 0, 0.3)'
                : '0 20px 40px rgba(0, 0, 0, 0.1)',
              my: 4,
            }}
          />
        </motion.div>

        {/* Contact Number */}
        <motion.div variants={itemVariants}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              p: 4,
              background: darkMode
                ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.6) 0%, rgba(20, 184, 166, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(20, 184, 166, 0.05) 100%)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              mt: 4,
              boxShadow: darkMode
                ? '0 10px 30px rgba(0, 0, 0, 0.2)'
                : '0 10px 30px rgba(0, 0, 0, 0.1)',
            }}
          >
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #14b8a6, #06b6d4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 20px rgba(20, 184, 166, 0.3)',
              }}
            >
              <Phone sx={{ color: 'white', fontSize: '1.5rem' }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography
                sx={{
                  color: darkMode ? '#94a3b8' : '#64748b',
                  fontSize: '0.9rem',
                  mb: 0.5,
                }}
              >
                Need help? Call us at
              </Typography>
              <Typography
                sx={{
                  color: darkMode ? '#e2e8f0' : '#1e293b',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  fontFamily: 'Poppins, sans-serif',
                }}
              >
                +1 (234) 567-8900
              </Typography>
            </Box>
          </Box>
        </motion.div>
      </Stack>
    </motion.div>
  );
};

export default AppointmentContent;