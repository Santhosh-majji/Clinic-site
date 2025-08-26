import React, { useState, useRef } from 'react';
import { Box, Container, Typography, IconButton } from '@mui/material';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import TestimonialCard from './TestimonialCard';

const TestimonialsSection = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      treatment: 'Cardiac Surgery',
      review: 'The care I received was exceptional. Dr. Johnson and her team made me feel comfortable throughout my entire treatment journey.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Robert Chen',
      treatment: 'Neurological Care',
      review: 'Outstanding expertise and compassionate care. The medical team went above and beyond to ensure my recovery was smooth.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Maria Rodriguez',
      treatment: 'Pediatric Care',
      review: 'Dr. Emily was wonderful with my daughter. The entire staff made our visits comfortable and stress-free.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const headingVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut', delay: 0.5 },
    },
  };

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 8, md: 12 },
        background: darkMode
          ? 'linear-gradient(135deg, #1e293b 0%, #0f4c75 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #e6fffa 100%)',
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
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
              What Our{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Patients Say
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
              Real stories from patients who experienced our exceptional care
            </Typography>
          </Box>
        </motion.div>

        {/* Testimonial Carousel */}
        <Box sx={{ position: 'relative', maxWidth: '900px', margin: '0 auto', px: { xs: 2, md: 0 } }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              <TestimonialCard 
                testimonial={testimonials[currentIndex]} 
                darkMode={darkMode} 
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons - Desktop */}
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <IconButton
              onClick={prevTestimonial}
              sx={{
                position: 'absolute',
                left: -70,
                top: '50%',
                transform: 'translateY(-50%)',
                background: darkMode
                  ? 'rgba(30, 41, 59, 0.8)'
                  : 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: darkMode ? '#e2e8f0' : '#1e293b',
                width: 50,
                height: 50,
                '&:hover': {
                  background: 'rgba(20, 184, 166, 0.2)',
                  transform: 'translateY(-50%) scale(1.1)',
                },
              }}
            >
              <ChevronLeft />
            </IconButton>

            <IconButton
              onClick={nextTestimonial}
              sx={{
                position: 'absolute',
                right: -70,
                top: '50%',
                transform: 'translateY(-50%)',
                background: darkMode
                  ? 'rgba(30, 41, 59, 0.8)'
                  : 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: darkMode ? '#e2e8f0' : '#1e293b',
                width: 50,
                height: 50,
                '&:hover': {
                  background: 'rgba(20, 184, 166, 0.2)',
                  transform: 'translateY(-50%) scale(1.1)',
                },
              }}
            >
              <ChevronRight />
            </IconButton>
          </Box>

          {/* Mobile Navigation */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, justifyContent: 'center', gap: 2, mt: 3 }}>
            <IconButton
              onClick={prevTestimonial}
              sx={{
                background: darkMode
                  ? 'rgba(30, 41, 59, 0.8)'
                  : 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: darkMode ? '#e2e8f0' : '#1e293b',
                width: 45,
                height: 45,
                '&:hover': {
                  background: 'rgba(20, 184, 166, 0.2)',
                },
              }}
            >
              <ChevronLeft />
            </IconButton>

            <IconButton
              onClick={nextTestimonial}
              sx={{
                background: darkMode
                  ? 'rgba(30, 41, 59, 0.8)'
                  : 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: darkMode ? '#e2e8f0' : '#1e293b',
                width: 45,
                height: 45,
                '&:hover': {
                  background: 'rgba(20, 184, 166, 0.2)',
                },
              }}
            >
              <ChevronRight />
            </IconButton>
          </Box>

          {/* Dots Indicator */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 3, md: 4 }, gap: 1.5 }}>
            {testimonials.map((_, index) => (
              <Box
                key={index}
                onClick={() => setCurrentIndex(index)}
                sx={{
                  width: index === currentIndex ? 24 : 12,
                  height: 12,
                  borderRadius: '6px',
                  background: index === currentIndex ? '#14b8a6' : 'rgba(148, 163, 184, 0.5)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: index === currentIndex ? '#14b8a6' : 'rgba(148, 163, 184, 0.7)',
                  },
                }}
              />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default TestimonialsSection;