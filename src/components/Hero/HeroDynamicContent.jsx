import React from 'react';
import { Box, Typography, Button, Chip } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowForward, PlayArrow, Star, Verified, LocalHospital } from '@mui/icons-material';

const HeroDynamicContent = ({ darkMode, currentSlide, slideIndex }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const getThemeIcon = (theme) => {
    switch (theme) {
      case 'medical': return <LocalHospital />;
      case 'technology': return <Star />;
      case 'care': return <Verified />;
      default: return <LocalHospital />;
    }
  };

  const getThemeColor = (theme) => {
    switch (theme) {
      case 'medical': return '#14b8a6';
      case 'technology': return '#06b6d4';
      case 'care': return '#10b981';
      default: return '#14b8a6';
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={slideIndex}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        style={{ width: '100%' }}
      >
        {/* Theme Chip */}
        <motion.div variants={itemVariants}>
          <Chip
            icon={getThemeIcon(currentSlide.theme)}
            label={currentSlide.theme.charAt(0).toUpperCase() + currentSlide.theme.slice(1)}
            sx={{
              background: `${getThemeColor(currentSlide.theme)}20`,
              color: getThemeColor(currentSlide.theme),
              border: `1px solid ${getThemeColor(currentSlide.theme)}40`,
              fontWeight: 600,
              mb: 3,
              fontSize: '0.9rem',
              '& .MuiChip-icon': {
                color: getThemeColor(currentSlide.theme),
              },
            }}
          />
        </motion.div>

        {/* Main Title */}
        <motion.div variants={itemVariants}>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem', lg: '4.5rem' },
              fontWeight: 900,
              lineHeight: 1.1,
              color: darkMode ? '#e2e8f0' : '#1e293b',
              fontFamily: 'Poppins, sans-serif',
              mb: 2,
              letterSpacing: '-0.02em',
            }}
          >
            {currentSlide.title.split(' ').map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                style={{
                  display: 'inline-block',
                  marginRight: '0.3em',
                  background: index === 1 
                    ? `linear-gradient(135deg, ${getThemeColor(currentSlide.theme)}, #06b6d4)`
                    : 'transparent',
                  WebkitBackgroundClip: index === 1 ? 'text' : 'initial',
                  WebkitTextFillColor: index === 1 ? 'transparent' : 'inherit',
                }}
              >
                {word}
              </motion.span>
            ))}
          </Typography>
        </motion.div>

        {/* Subtitle */}
        <motion.div variants={itemVariants}>
          <Typography
            variant="h4"
            sx={{
              fontSize: { xs: '1.3rem', md: '1.8rem' },
              fontWeight: 600,
              color: getThemeColor(currentSlide.theme),
              fontFamily: 'Poppins, sans-serif',
              mb: 3,
              lineHeight: 1.3,
            }}
          >
            {currentSlide.subtitle}
          </Typography>
        </motion.div>

        {/* Description */}
        <motion.div variants={itemVariants}>
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: '1.1rem', md: '1.3rem' },
              fontWeight: 400,
              color: darkMode ? '#cbd5e1' : '#475569',
              lineHeight: 1.6,
              mb: 4,
              maxWidth: '500px',
            }}
          >
            {currentSlide.description}
          </Typography>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants}>
          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 4 }}>
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                sx={{
                  background: `linear-gradient(135deg, ${getThemeColor(currentSlide.theme)}, #06b6d4)`,
                  color: 'white',
                  fontWeight: 700,
                  padding: '16px 32px',
                  borderRadius: '50px',
                  textTransform: 'none',
                  fontSize: '1.1rem',
                  fontFamily: 'Poppins, sans-serif',
                  boxShadow: `0 8px 30px ${getThemeColor(currentSlide.theme)}40`,
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  '&:hover': {
                    boxShadow: `0 12px 40px ${getThemeColor(currentSlide.theme)}60`,
                  },
                }}
              >
                {currentSlide.cta}
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outlined"
                size="large"
                startIcon={<PlayArrow />}
                sx={{
                  color: darkMode ? '#e2e8f0' : '#1e293b',
                  borderColor: darkMode ? '#475569' : '#cbd5e1',
                  fontWeight: 600,
                  padding: '16px 32px',
                  borderRadius: '50px',
                  textTransform: 'none',
                  fontSize: '1.1rem',
                  fontFamily: 'Poppins, sans-serif',
                  background: darkMode 
                    ? 'rgba(30, 41, 59, 0.6)' 
                    : 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(10px)',
                  '&:hover': {
                    borderColor: getThemeColor(currentSlide.theme),
                    color: getThemeColor(currentSlide.theme),
                    background: `${getThemeColor(currentSlide.theme)}10`,
                  },
                }}
              >
                Watch Video
              </Button>
            </motion.div>
          </Box>
        </motion.div>

        {/* Stats */}
        <motion.div variants={itemVariants}>
          <Box
            sx={{
              display: 'flex',
              gap: 4,
              flexWrap: 'wrap',
              alignItems: 'center',
            }}
          >
            {[
              { number: '10k+', label: 'Happy Patients' },
              { number: '50+', label: 'Expert Doctors' },
              { number: '15+', label: 'Years Experience' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5, type: 'spring' }}
              >
                <Box sx={{ textAlign: 'center' }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      color: getThemeColor(currentSlide.theme),
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: { xs: '1.5rem', md: '2rem' },
                      lineHeight: 1,
                    }}
                  >
                    {stat.number}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: darkMode ? '#94a3b8' : '#64748b',
                      fontWeight: 500,
                      fontSize: '0.9rem',
                      mt: 0.5,
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </motion.div>
            ))}
          </Box>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default HeroDynamicContent;