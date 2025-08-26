import React, { useRef } from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import DoctorCard from './DoctorCard';

const DoctorsSection = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const doctors = [
    {
      name: 'Dr. Sarah Johnson',
      specialization: 'Cardiologist',
      bio: 'Leading heart specialist with 15+ years experience in cardiovascular surgery and interventional cardiology.',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Dr. Michael Chen',
      specialization: 'Neurologist',
      bio: 'Expert in brain and nervous system disorders with advanced training in neurosurgery and stroke care.',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Dr. Emily Rodriguez',
      specialization: 'Pediatrician',
      bio: 'Compassionate children\'s healthcare specialist focused on preventive care and child development.',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Dr. James Wilson',
      specialization: 'Orthopedic Surgeon',
      bio: 'Specialized in joint replacement and sports medicine with minimally invasive surgical techniques.',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
  ];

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

  const headingVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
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
                position: 'relative',
                display: 'inline-block',
              }}
            >
              Meet Our Expert{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: -8,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: 'linear-gradient(90deg, #14b8a6, #06b6d4)',
                    borderRadius: 2,
                    animation: 'underlineGrow 2s ease-out infinite',
                  },
                  '@keyframes underlineGrow': {
                    '0%, 100%': { transform: 'scaleX(0.3)' },
                    '50%': { transform: 'scaleX(1)' },
                  },
                }}
              >
                Doctors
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
              World-class medical professionals dedicated to your health and wellness
            </Typography>
          </Box>
        </motion.div>

        {/* Doctors Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Grid container spacing={4}>
            {doctors.map((doctor, index) => (
              <Grid item xs={12} sm={6} lg={3} key={index}>
                <DoctorCard doctor={doctor} darkMode={darkMode} index={index} />
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default DoctorsSection;