import React from 'react';
import { Box, Grid, Typography, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import { Verified, Star, TrendingUp } from '@mui/icons-material';

const InteractivePhotoCollage = ({ darkMode }) => {
  const photos = [
    {
      src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Modern clinic reception area',
      title: 'Modern Facilities',
      badge: 'State-of-the-Art',
    },
    {
      src: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Medical consultation',
      title: 'Expert Care',
      badge: '24/7 Available',
    },
    {
      src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Advanced medical technology',
      title: 'Latest Technology',
      badge: 'Advanced Equipment',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <Box
      sx={{
        maxWidth: '100%',
        margin: '0 auto',
      }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Grid container spacing={4}>
          {/* Large Featured Image */}
          <Grid item xs={12} md={7}>
            <motion.div variants={cardVariants}>
              <Box
                sx={{
                  position: 'relative',
                  height: { xs: '300px', md: '450px' },
                  borderRadius: '32px',
                  overflow: 'hidden',
                  background: `linear-gradient(135deg, #14b8a6, #06b6d4)`,
                  boxShadow: '0 25px 50px rgba(20, 184, 166, 0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.4s ease',
                  '&:hover': {
                    transform: 'translateY(-10px) scale(1.02)',
                    boxShadow: '0 35px 70px rgba(20, 184, 166, 0.4)',
                  },
                }}
              >
                <Box
                  component="img"
                  src={photos[0].src}
                  alt={photos[0].alt}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                
                {/* Overlay Content */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    p: 4,
                    color: 'white',
                  }}
                >
                  <Chip
                    label={photos[0].badge}
                    sx={{
                      background: 'rgba(20, 184, 166, 0.9)',
                      color: 'white',
                      fontWeight: 600,
                      mb: 2,
                    }}
                  />
                  <Typography variant="h5" sx={{ fontWeight: 700, fontFamily: 'Poppins, sans-serif' }}>
                    {photos[0].title}
                  </Typography>
                </Box>
              </Box>
            </motion.div>
          </Grid>

          {/* Right Column - Two Smaller Images */}
          <Grid item xs={12} md={5}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, height: '100%' }}>
              {photos.slice(1).map((photo, index) => (
                <motion.div
                  key={index + 1}
                  variants={cardVariants}
                  style={{ flex: 1 }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                      height: { xs: '200px', md: '210px' },
                      borderRadius: '24px',
                      overflow: 'hidden',
                      background: `linear-gradient(135deg, ${index === 0 ? '#f59e0b' : '#8b5cf6'}, #14b8a6)`,
                      boxShadow: `0 20px 40px ${index === 0 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(139, 92, 246, 0.2)'}`,
                      cursor: 'pointer',
                      transition: 'all 0.4s ease',
                      '&:hover': {
                        transform: 'translateY(-8px) scale(1.03)',
                        boxShadow: `0 25px 50px ${index === 0 ? 'rgba(245, 158, 11, 0.3)' : 'rgba(139, 92, 246, 0.3)'}`,
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src={photo.src}
                      alt={photo.alt}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                    
                    {/* Overlay Content */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        background: 'linear-gradient(rgba(0,0,0,0.4), transparent)',
                        p: 3,
                        color: 'white',
                      }}
                    >
                      <Chip
                        label={photo.badge}
                        size="small"
                        sx={{
                          background: 'rgba(255, 255, 255, 0.9)',
                          color: '#1e293b',
                          fontWeight: 600,
                          mb: 1,
                        }}
                      />
                      <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.1rem' }}>
                        {photo.title}
                      </Typography>
                    </Box>
                  </Box>
                </motion.div>
              ))}
            </Box>
          </Grid>
        </Grid>
        
        {/* Stats Row */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-around',
              mt: 6,
              p: 4,
              background: darkMode
                ? 'rgba(30, 41, 59, 0.4)'
                : 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(20px)',
              borderRadius: '24px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
            }}
          >
            {[
              { icon: <Verified sx={{ color: '#14b8a6' }} />, number: '15+', label: 'Years Experience' },
              { icon: <Star sx={{ color: '#fbbf24' }} />, number: '10K+', label: 'Happy Patients' },
              { icon: <TrendingUp sx={{ color: '#06b6d4' }} />, number: '50+', label: 'Expert Doctors' },
            ].map((stat, index) => (
              <Box key={index} sx={{ textAlign: 'center' }}>
                <Box sx={{ mb: 1 }}>{stat.icon}</Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    color: '#14b8a6',
                    fontFamily: 'Poppins, sans-serif',
                    mb: 0.5,
                  }}
                >
                  {stat.number}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: darkMode ? '#94a3b8' : '#64748b',
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </motion.div>
      </motion.div>
    </Box>
  );
};

export default InteractivePhotoCollage;