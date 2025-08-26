import React, { useState, useRef } from 'react';
import { Box, Container, Typography, Grid, IconButton, Modal } from '@mui/material';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Close, ChevronLeft, ChevronRight, ZoomIn } from '@mui/icons-material';

const GallerySection = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const galleryImages = [
    {
      id: 1,
      title: 'Modern Reception Area',
      category: 'Reception',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Comfortable and welcoming reception area with modern amenities'
    },
    {
      id: 2,
      title: 'Consultation Room',
      category: 'Consultation',
      image: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Private consultation rooms equipped with latest medical technology'
    },
    {
      id: 3,
      title: 'Advanced Laboratory',
      category: 'Laboratory',
      image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'State-of-the-art laboratory for accurate diagnostics'
    },
    {
      id: 4,
      title: 'Waiting Lounge',
      category: 'Waiting Area',
      image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Spacious and comfortable waiting area for patients and families'
    },
    {
      id: 5,
      title: 'Medical Equipment',
      category: 'Equipment',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Advanced medical equipment for comprehensive healthcare'
    },
    {
      id: 6,
      title: 'Emergency Room',
      category: 'Emergency',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '24/7 emergency care facility with rapid response capabilities'
    }
  ];

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(galleryImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(galleryImages[prevIndex]);
  };

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 8, md: 12 },
        background: darkMode
          ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
        position: 'relative',
      }}
    >
      <Container maxWidth="xl">
        {/* Section Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8 }}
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
              Clinic{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Facilities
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
              Take a virtual tour of our modern medical facility and advanced equipment
            </Typography>
          </Box>
        </motion.div>

        {/* Gallery Grid */}
        <Grid container spacing={3}>
          {galleryImages.map((image, index) => (
            <Grid item xs={12} sm={6} md={4} key={image.id}>
              <motion.div
                initial={{ y: 60, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: 60, opacity: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Box
                  onClick={() => openLightbox(image, index)}
                  sx={{
                    position: 'relative',
                    height: 280,
                    borderRadius: '20px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    background: darkMode ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: darkMode
                      ? '0 10px 30px rgba(0, 0, 0, 0.3)'
                      : '0 10px 30px rgba(0, 0, 0, 0.1)',
                    '&:hover': {
                      boxShadow: '0 20px 60px rgba(20, 184, 166, 0.3)',
                      '& .overlay': { opacity: 1 },
                      '& .zoom-icon': { transform: 'scale(1)' },
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={image.image}
                    alt={image.title}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease',
                      '&:hover': { transform: 'scale(1.05)' },
                    }}
                  />
                  
                  {/* Overlay */}
                  <Box
                    className="overlay"
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.8), rgba(6, 182, 212, 0.8))',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column',
                    }}
                  >
                    <ZoomIn
                      className="zoom-icon"
                      sx={{
                        color: 'white',
                        fontSize: '3rem',
                        transform: 'scale(0)',
                        transition: 'transform 0.3s ease',
                        mb: 2,
                      }}
                    />
                    <Typography
                      variant="h6"
                      sx={{
                        color: 'white',
                        fontWeight: 700,
                        textAlign: 'center',
                        fontFamily: 'Poppins, sans-serif',
                      }}
                    >
                      {image.title}
                    </Typography>
                  </Box>

                  {/* Category Badge */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      background: 'rgba(20, 184, 166, 0.9)',
                      color: 'white',
                      px: 2,
                      py: 1,
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    {image.category}
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Lightbox Modal */}
      <Modal
        open={!!selectedImage}
        onClose={closeLightbox}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
        }}
      >
        <Box
          sx={{
            position: 'relative',
            maxWidth: '90vw',
            maxHeight: '90vh',
            outline: 'none',
          }}
        >
          <AnimatePresence>
            {selectedImage && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  <Box
                    component="img"
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    sx={{
                      width: '100%',
                      height: 'auto',
                      maxHeight: '80vh',
                      objectFit: 'contain',
                    }}
                  />
                  
                  {/* Image Info */}
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))',
                      color: 'white',
                      p: 3,
                    }}
                  >
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                      {selectedImage.title}
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      {selectedImage.description}
                    </Typography>
                  </Box>
                </Box>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <IconButton
            onClick={prevImage}
            sx={{
              position: 'absolute',
              left: -60,
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(255, 255, 255, 0.9)',
              color: '#1e293b',
              '&:hover': { background: 'rgba(20, 184, 166, 0.9)', color: 'white' },
            }}
          >
            <ChevronLeft />
          </IconButton>

          <IconButton
            onClick={nextImage}
            sx={{
              position: 'absolute',
              right: -60,
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(255, 255, 255, 0.9)',
              color: '#1e293b',
              '&:hover': { background: 'rgba(20, 184, 166, 0.9)', color: 'white' },
            }}
          >
            <ChevronRight />
          </IconButton>

          {/* Close Button */}
          <IconButton
            onClick={closeLightbox}
            sx={{
              position: 'absolute',
              top: -50,
              right: 0,
              background: 'rgba(255, 255, 255, 0.9)',
              color: '#1e293b',
              '&:hover': { background: 'rgba(239, 68, 68, 0.9)', color: 'white' },
            }}
          >
            <Close />
          </IconButton>
        </Box>
      </Modal>
    </Box>
  );
};

export default GallerySection;