import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, Button, Chip, Grid } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowForward,  Star, Verified, TrendingUp } from '@mui/icons-material';
import MarqueeText from './MarqueeText';
import FloatingIcons from './FloatingIcons';

const HeroSection = ({ darkMode }) => {
  const [scrollY, setScrollY] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroData = [
    {
      badge: '🏆 Trusted by Thousands',
      title: 'Your Health,',
      highlight: 'Our Priority',
      subtitle: 'Join over 10,000 patients who trust our experienced medical team for comprehensive healthcare solutions tailored to your needs',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      stats: { number: '15+', label: 'Years' },
      color: '#14b8a6'
    },
    {
      badge: '⚡ Always Here for You',
      title: 'Emergency Care',
      highlight: 'When You Need It',
      subtitle: 'Our dedicated emergency team is available around the clock, equipped with advanced medical technology to handle any urgent situation',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      stats: { number: '24/7', label: 'Support' },
      color: '#14b8a6'
    },
    {
      badge: '💚 Caring Approach',
      title: 'Personalized',
      highlight: 'Healthcare',
      subtitle: 'We believe every patient deserves individual attention. Our doctors take time to understand your concerns and create treatment plans just for you',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      stats: { number: '5.0★', label: 'Rating' },
      color: '#14b8a6'
    }
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroData.length]);

  const currentData = heroData[currentSlide];

  return (
    <Box
      sx={{
        minHeight: '110vh',
        background: darkMode
          ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #14b8a6 100%)'
          : 'linear-gradient(135deg, #ffffff 0%, #f0fdfa 50%, #14b8a6 100%)',
        position: 'relative',
        overflow: 'hidden',
        pt: 12,
        pb: 8,
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${currentData.color}20 0%, transparent 70%)`,
          filter: 'blur(40px)',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '20%',
          left: '10%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${currentData.color}15 0%, transparent 70%)`,
          filter: 'blur(30px)',
          zIndex: 0,
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
        <Grid container spacing={8} alignItems="center" sx={{ minHeight: 'calc(110vh - 200px)' }}>
          {/* Left Content */}
          <Grid item xs={12} lg={7}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                style={{ transform: `translateY(${scrollY * 0.1}px)` }}
              >
                {/* Badge */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                >
                  <Chip
                    label={currentData.badge}
                    sx={{
                      background: `${currentData.color}20`,
                      color: currentData.color,
                      border: `1px solid ${currentData.color}40`,
                      fontWeight: 700,
                      fontSize: '1rem',
                      px: 2,
                      py: 1,
                      mb: 4,
                      '& .MuiChip-label': { px: 2 },
                    }}
                  />
                </motion.div>

                {/* Main Title */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: { xs: '2rem', md: '2.5rem', lg: '3rem' },
                      fontWeight: 700,
                      lineHeight: 1.2,
                      color: darkMode ? '#e2e8f0' : '#1e293b',
                      fontFamily: 'Poppins, sans-serif',
                      mb: 2,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {currentData.title}
                    <br />
                    <Box
                      component="span"
                      sx={{
                        background: `linear-gradient(135deg, ${currentData.color}, #06b6d4)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      {currentData.highlight}
                    </Box>
                  </Typography>
                </motion.div>

                {/* Subtitle */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      fontSize: { xs: '1.2rem', md: '1.5rem' },
                      fontWeight: 400,
                      color: darkMode ? '#cbd5e1' : '#475569',
                      lineHeight: 1.6,
                      mb: 6,
                      maxWidth: '600px',
                    }}
                  >
                    {currentData.subtitle}
                  </Typography>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 6 }}>
                    <motion.div
                      whileHover={{ scale: 1.05, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        variant="contained"
                        size="large"
                        endIcon={<ArrowForward />}
                        onClick={() => {
                          const element = document.getElementById('appointment');
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        sx={{
                          background: `linear-gradient(135deg, ${currentData.color}, #06b6d4)`,
                          color: 'white',
                          fontWeight: 700,
                          px: { xs: 3, md: 4 },
                          py: { xs: 1.5, md: 2 },
                          borderRadius: '50px',
                          textTransform: 'none',
                          fontSize: { xs: '1rem', md: '1.1rem' },
                          fontFamily: 'Poppins, sans-serif',
                          boxShadow: `0 10px 30px ${currentData.color}40`,
                          '&:hover': {
                            boxShadow: `0 15px 40px ${currentData.color}60`,
                          },
                        }}
                      >
                        Book Appointment
                      </Button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.05, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      
                    </motion.div>
                  </Box>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                >
                  <Box sx={{ display: 'flex', gap: { xs: 3, md: 6 }, alignItems: 'center', flexWrap: 'wrap' }}>
                    {[
                      { icon: <Verified />, number: '10k+', label: 'Patients' },
                      { icon: <Star />, number: '50+', label: 'Doctors' },
                      { icon: <TrendingUp />, number: currentData.stats.number, label: currentData.stats.label },
                    ].map((stat, index) => (
                      <motion.div
                        key={index}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.7 + index * 0.1, type: 'spring' }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 1.5 } }}>
                          <Box
                            sx={{
                              color: currentData.color,
                              background: `${currentData.color}20`,
                              borderRadius: '50%',
                              p: 1,
                              display: 'flex',
                            }}
                          >
                            {stat.icon}
                          </Box>
                          <Box>
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 800,
                                color: darkMode ? '#e2e8f0' : '#1e293b',
                                fontFamily: 'Poppins, sans-serif',
                                lineHeight: 1,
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
                        </Box>
                      </motion.div>
                    ))}
                  </Box>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </Grid>

          {/* Right Visual */}
          <Grid item xs={12} lg={5}>
            <motion.div
              style={{ transform: `translateY(${scrollY * 0.15}px)` }}
            >
              <Box sx={{ position: 'relative', height: { xs: 400, md: 600 }, px: { xs: 2, md: 0 } }}>
                {/* Main Image */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                    }}
                  >
                    <Box
                      sx={{
                        width: '100%',
                        height: '100%',
                        borderRadius: { xs: '24px', md: '32px' },
                        background: `linear-gradient(135deg, ${currentData.color}20, transparent)`,
                        backdropFilter: 'blur(20px)',
                        border: '2px solid rgba(255, 255, 255, 0.2)',
                        overflow: 'hidden',
                        position: 'relative',
                        boxShadow: `0 40px 80px ${currentData.color}30`,
                        mx: { xs: 'auto', md: 0 },
                        maxWidth: { xs: '90%', md: '100%' },
                      }}
                    >
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          backgroundImage: `url(${currentData.image})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          filter: 'brightness(1.1) contrast(1.1)',
                        }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: `linear-gradient(135deg, ${currentData.color}10, transparent 60%)`,
                        }}
                      />
                    </Box>
                  </motion.div>
                </AnimatePresence>

                {/* Stats Card Below Image */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    bottom: -50,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 3,
                  }}
                >
                  <Box
                    sx={{
                      background: darkMode ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(20px)',
                      borderRadius: '20px',
                      p: 3,
                      border: '2px solid rgba(255, 255, 255, 0.2)',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                      minWidth: '120px',
                      textAlign: 'center',
                    }}
                  >
                    <Typography
                      variant="h4"
                      sx={{
                        color: currentData.color,
                        fontWeight: 800,
                        fontFamily: 'Poppins, sans-serif',
                        mb: 0.5,
                        fontSize: { xs: '1.5rem', md: '2rem' },
                      }}
                    >
                      {currentData.stats.number}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: darkMode ? '#94a3b8' : '#64748b',
                        fontWeight: 500,
                        fontSize: '0.9rem',
                      }}
                    >
                      {currentData.stats.label}
                    </Typography>
                  </Box>
                </motion.div>

                {/* Navigation Dots */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: -100,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: 2,
                    zIndex: 2,
                  }}
                >
                  {heroData.map((_, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Box
                        onClick={() => setCurrentSlide(index)}
                        sx={{
                          width: index === currentSlide ? 40 : 12,
                          height: 12,
                          borderRadius: '6px',
                          background: index === currentSlide 
                            ? `linear-gradient(135deg, ${currentData.color}, #06b6d4)`
                            : darkMode ? 'rgba(148, 163, 184, 0.5)' : 'rgba(100, 116, 139, 0.5)',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          border: '1px solid rgba(255, 255, 255, 0.3)',
                          boxShadow: index === currentSlide ? `0 4px 15px ${currentData.color}40` : 'none',
                        }}
                      />
                    </motion.div>
                  ))}
                </Box>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      <FloatingIcons darkMode={darkMode} />
      <MarqueeText darkMode={darkMode} />
    </Box>
  );
};

export default HeroSection;