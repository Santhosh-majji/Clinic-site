import React, { useRef } from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import InteractivePhotoCollage from './InteractivePhotoCollage';
import TypewriterText from './TypewriterText';
import FloatingMedicalIcons from './FloatingMedicalIcons';

const AboutSection = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 8, md: 12 },
        background: darkMode
          ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
          : 'linear-gradient(135deg, #f0fdfa 0%, #ffffff 100%)',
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
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(20, 184, 166, 0.1) 0%, transparent 70%)',
          filter: 'blur(40px)',
          zIndex: 0,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Main Heading */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: -50, opacity: 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
        >
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                fontWeight: 800,
                lineHeight: 1.1,
                mb: 2,
                fontFamily: 'Poppins, sans-serif',
                color: darkMode ? '#e2e8f0' : '#1e293b',
              }}
            >
              About{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                MediCare
              </Box>
            </Typography>
            {/* Our Story Content */}
            <Box sx={{ maxWidth: '900px', margin: '0 auto', mb: 6 }}>
              <Grid container spacing={4}>
                {/* Left Column */}
                <Grid item xs={12} md={6}>
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={isInView ? { x: 0, opacity: 1 } : { x: -50, opacity: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                  >
                    <Box sx={{ mb: 4 }}>
                      <Typography
                        variant="h5"
                        sx={{
                          color: '#14b8a6',
                          fontWeight: 700,
                          fontFamily: 'Poppins, sans-serif',
                          mb: 2,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                        }}
                      >
                        👥 Who We Are
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: darkMode ? '#cbd5e1' : '#475569',
                          lineHeight: 1.7,
                          fontSize: '1rem',
                          mb: 3,
                        }}
                      >
                        We are a dedicated team of board-certified medical professionals committed to providing personalized, compassionate healthcare. Our clinic combines modern medical expertise with a warm, family-centered approach to ensure every patient feels valued and cared for.
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 4 }}>
                      <Typography
                        variant="h5"
                        sx={{
                          color: '#f59e0b',
                          fontWeight: 700,
                          fontFamily: 'Poppins, sans-serif',
                          mb: 2,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                        }}
                      >
                        🎯 What We Do
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: darkMode ? '#cbd5e1' : '#475569',
                          lineHeight: 1.7,
                          fontSize: '1rem',
                        }}
                      >
                        We offer comprehensive medical services ranging from preventive care and routine checkups to specialized treatments and emergency care. Using advanced technology and evidence-based practices, we ensure optimal patient outcomes while maintaining the highest standards of medical excellence.
                      </Typography>
                    </Box>
                  </motion.div>
                </Grid>

                {/* Right Column */}
                <Grid item xs={12} md={6}>
                  <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    animate={isInView ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  >
                    <Box sx={{ mb: 4 }}>
                      <Typography
                        variant="h5"
                        sx={{
                          color: '#8b5cf6',
                          fontWeight: 700,
                          fontFamily: 'Poppins, sans-serif',
                          mb: 2,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                        }}
                      >
                        💡 Why We Started
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: darkMode ? '#cbd5e1' : '#475569',
                          lineHeight: 1.7,
                          fontSize: '1rem',
                          mb: 3,
                        }}
                      >
                        Founded in 2008 with a clear vision to bridge the gap between cutting-edge medical technology and human-centered care. We believe that quality healthcare should be accessible, affordable, and delivered with genuine compassion for every individual who walks through our doors.
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 4 }}>
                      <Typography
                        variant="h5"
                        sx={{
                          color: '#ef4444',
                          fontWeight: 700,
                          fontFamily: 'Poppins, sans-serif',
                          mb: 2,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                        }}
                      >
                        ❤️ How We Care
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: darkMode ? '#cbd5e1' : '#475569',
                          lineHeight: 1.7,
                          fontSize: '1rem',
                        }}
                      >
                        Every patient receives individualized attention through our holistic approach that combines medical expertise with emotional support. We take time to listen, understand your concerns, and create personalized treatment plans that address not just symptoms, but your overall well-being.
                      </Typography>
                    </Box>
                  </motion.div>
                </Grid>
              </Grid>
            </Box>
            <TypewriterText darkMode={darkMode} />
          </Box>
        </motion.div>

        {/* Key Features Cards */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, flexWrap: 'wrap', mb: 8 }}>
            {[
              { icon: '🏆', text: 'Award-Winning Care', color: '#14b8a6' },
              { icon: '⚡', text: '24/7 Emergency', color: '#f59e0b' },
              { icon: '💎', text: 'Premium Facilities', color: '#8b5cf6' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Box
                  sx={{
                    background: darkMode
                      ? 'rgba(30, 41, 59, 0.6)'
                      : 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '20px',
                    border: `2px solid ${feature.color}30`,
                    p: 3,
                    textAlign: 'center',
                    minWidth: '180px',
                    boxShadow: `0 10px 30px ${feature.color}20`,
                    cursor: 'pointer',
                  }}
                >
                  <Typography sx={{ fontSize: '2.5rem', mb: 1 }}>{feature.icon}</Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      color: feature.color,
                      fontWeight: 700,
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '1rem',
                    }}
                  >
                    {feature.text}
                  </Typography>
                </Box>
              </motion.div>
            ))}
          </Box>
        </motion.div>

        {/* Two Column Layout */}
        <Grid container spacing={8} alignItems="center">
          {/* Left - Images */}
          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
              transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
            >
              <InteractivePhotoCollage darkMode={darkMode} />
            </motion.div>
          </Grid>

          {/* Right - Content */}
          <Grid item xs={12} lg={6}>
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
              transition={{ delay: 1, duration: 0.8, ease: 'easeOut' }}
            >
              <Box sx={{ pl: { lg: 4 } }}>
                {/* Mission Statement */}
                <Box
                  sx={{
                    background: `linear-gradient(135deg, #14b8a6, #06b6d4)`,
                    borderRadius: '24px',
                    p: 4,
                    color: 'white',
                    mb: 4,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -50,
                      right: -50,
                      width: 150,
                      height: 150,
                      borderRadius: '50%',
                      background: 'rgba(255, 255, 255, 0.1)',
                      filter: 'blur(40px)',
                    }}
                  />
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      mb: 2,
                      fontFamily: 'Poppins, sans-serif',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    Our Mission
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: '1.1rem',
                      lineHeight: 1.7,
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    To provide exceptional healthcare services that combine cutting-edge medical technology 
                    with compassionate care, ensuring every patient receives personalized treatment in a 
                    comfortable, modern environment.
                  </Typography>
                </Box>

                {/* Key Benefits */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {[
                    { icon: '🏥', title: 'Modern Facilities', desc: 'State-of-the-art equipment and comfortable environment' },
                    { icon: '👨‍⚕️', title: 'Expert Team', desc: 'Board-certified specialists with proven experience' },
                    { icon: '💎', title: 'Personalized Care', desc: 'Tailored treatment plans for optimal results' },
                  ].map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: 50, opacity: 0 }}
                      animate={isInView ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
                      transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                      whileHover={{ x: 10 }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 3,
                          p: 3,
                          background: darkMode
                            ? 'rgba(30, 41, 59, 0.4)'
                            : 'rgba(255, 255, 255, 0.7)',
                          backdropFilter: 'blur(10px)',
                          borderRadius: '16px',
                          border: '1px solid rgba(20, 184, 166, 0.2)',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderColor: '#14b8a6',
                            boxShadow: '0 10px 30px rgba(20, 184, 166, 0.2)',
                          },
                        }}
                      >
                        <Typography sx={{ fontSize: '2rem' }}>{benefit.icon}</Typography>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 600,
                              color: darkMode ? '#e2e8f0' : '#1e293b',
                              mb: 0.5,
                              fontFamily: 'Poppins, sans-serif',
                            }}
                          >
                            {benefit.title}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: darkMode ? '#94a3b8' : '#64748b',
                              lineHeight: 1.5,
                            }}
                          >
                            {benefit.desc}
                          </Typography>
                        </Box>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      <FloatingMedicalIcons darkMode={darkMode} />
    </Box>
  );
};

export default AboutSection;