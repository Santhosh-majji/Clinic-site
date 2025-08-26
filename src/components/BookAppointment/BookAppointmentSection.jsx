import React, { useRef } from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import AppointmentForm from './AppointmentForm';

const BookAppointmentSection = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 10, md: 15 },
        background: darkMode
          ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.1), rgba(6, 182, 212, 0.1))',
          filter: 'blur(40px)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '20%',
          left: '10%',
          width: 150,
          height: 150,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(20, 184, 166, 0.1))',
          filter: 'blur(30px)',
        }}
      />

      <Container maxWidth="lg">
        {/* Section Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                fontWeight: 800,
                lineHeight: 1.2,
                mb: 2,
                fontFamily: 'Poppins, sans-serif',
                color: darkMode ? '#e2e8f0' : '#1e293b',
              }}
            >
              Schedule Your{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Visit
              </Box>
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: darkMode ? '#94a3b8' : '#64748b',
                fontSize: '1.2rem',
                fontWeight: 400,
                maxWidth: '600px',
                margin: '0 auto',
                lineHeight: 1.6,
              }}
            >
              Book your appointment with our expert medical team in just a few clicks
            </Typography>
          </Box>
        </motion.div>

        {/* Main Content */}
        <Grid container spacing={8} alignItems="center">
          {/* Left Side - Visual Content */}
          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            >
              <Box sx={{ position: 'relative' }}>
                {/* Modern Illustration */}
                <Box
                  sx={{
                    width: '100%',
                    height: { xs: 300, md: 400 },
                    background: darkMode
                      ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(20, 184, 166, 0.1) 100%)'
                      : 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(20, 184, 166, 0.1) 100%)',
                    borderRadius: '32px',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Calendar Icon */}
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Box
                      sx={{
                        fontSize: { xs: '4rem', md: '5rem' },
                        mb: 2,
                        filter: 'drop-shadow(0 10px 20px rgba(20, 184, 166, 0.3))',
                      }}
                    >
                      📅
                    </Box>
                  </motion.div>
                  
                  <Typography
                    variant="h4"
                    sx={{
                      color: darkMode ? '#e2e8f0' : '#1e293b',
                      fontWeight: 700,
                      textAlign: 'center',
                      fontFamily: 'Poppins, sans-serif',
                      mb: 1,
                    }}
                  >
                    Easy Booking
                  </Typography>
                  
                  <Typography
                    sx={{
                      color: darkMode ? '#94a3b8' : '#64748b',
                      textAlign: 'center',
                      fontSize: '1.1rem',
                      px: 3,
                    }}
                  >
                    Quick and secure appointment scheduling
                  </Typography>

                  {/* Floating Elements */}
                  <motion.div
                    animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
                    transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                    style={{
                      position: 'absolute',
                      top: '20%',
                      right: '15%',
                      fontSize: '2rem',
                    }}
                  >
                    🩺
                  </motion.div>
                  
                  <motion.div
                    animate={{ y: [10, -10, 10], rotate: [5, -5, 5] }}
                    transition={{ duration: 5, repeat: Infinity, delay: 2 }}
                    style={{
                      position: 'absolute',
                      bottom: '20%',
                      left: '15%',
                      fontSize: '2rem',
                    }}
                  >
                    ⏰
                  </motion.div>
                </Box>

                {/* Stats Cards */}
                <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                  {[
                    { number: '24/7', label: 'Available' },
                    { number: '5min', label: 'Quick Booking' },
                    { number: '100%', label: 'Secure' },
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ y: 30, opacity: 0 }}
                      animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                      style={{ flex: 1 }}
                    >
                      <Box
                        sx={{
                          p: 3,
                          background: darkMode
                            ? 'rgba(30, 41, 59, 0.6)'
                            : 'rgba(255, 255, 255, 0.8)',
                          backdropFilter: 'blur(10px)',
                          borderRadius: '16px',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          textAlign: 'center',
                        }}
                      >
                        <Typography
                          variant="h5"
                          sx={{
                            color: '#14b8a6',
                            fontWeight: 800,
                            fontFamily: 'Poppins, sans-serif',
                          }}
                        >
                          {stat.number}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: darkMode ? '#94a3b8' : '#64748b',
                            fontSize: '0.9rem',
                          }}
                        >
                          {stat.label}
                        </Typography>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </Box>
            </motion.div>
          </Grid>

          {/* Right Side - Form */}
          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
            >
              <AppointmentForm darkMode={darkMode} />
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default BookAppointmentSection;