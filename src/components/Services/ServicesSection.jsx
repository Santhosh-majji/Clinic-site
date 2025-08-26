import React, { useRef, useState } from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import ServiceCard from './ServiceCard';
import AnimatedCTAButton from './AnimatedCTAButton';
// import { serviceImages } from '../../assets/images';
const serviceImages = {};
import { 
  LocalHospital, 
  Favorite, 
  Psychology, 
  MedicalServices 
} from '@mui/icons-material';

const ServicesSection = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [showAllServices, setShowAllServices] = useState(false);

  const allServices = [
    {
      icon: <LocalHospital />,
      title: 'Emergency Care',
      description: 'Round-the-clock emergency medical services with rapid response team, advanced life support, and state-of-the-art trauma care facilities.',
      gradient: 'linear-gradient(135deg, #14b8a6, #06b6d4)',
      color: '#14b8a6',
      image: serviceImages.emergency || 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: <Favorite />,
      title: 'Cardiology',
      description: 'Comprehensive cardiovascular care including diagnostic testing, interventional procedures, and preventive heart health programs.',
      gradient: 'linear-gradient(135deg, #ef4444, #f97316)',
      color: '#ef4444',
      image: serviceImages.cardiology || 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: <Psychology />,
      title: 'Mental Health',
      description: 'Professional psychological support, therapy services, and mental wellness programs designed to promote emotional well-being.',
      gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
      color: '#8b5cf6',
      image: serviceImages.mentalHealth || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: <MedicalServices />,
      title: 'Dental Care',
      description: 'Complete oral healthcare including preventive care, restorative treatments, cosmetic dentistry, and oral surgery services.',
      gradient: 'linear-gradient(135deg, #10b981, #14b8a6)',
      color: '#10b981',
      image: serviceImages.dental || 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: <LocalHospital />,
      title: 'Orthopedics',
      description: 'Advanced musculoskeletal care including joint replacement, sports medicine, and minimally invasive surgical procedures.',
      gradient: 'linear-gradient(135deg, #f59e0b, #f97316)',
      color: '#f59e0b',
      image: serviceImages.orthopedics || 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: <MedicalServices />,
      title: 'Pediatrics',
      description: 'Specialized healthcare for infants, children, and adolescents including wellness checkups and developmental assessments.',
      gradient: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
      color: '#06b6d4',
      image: serviceImages.pediatrics || 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: <Psychology />,
      title: 'Dermatology',
      description: 'Complete skin care solutions including medical dermatology, cosmetic treatments, and advanced skin cancer screening.',
      gradient: 'linear-gradient(135deg, #ec4899, #f43f5e)',
      color: '#ec4899',
      image: serviceImages.dermatology || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: <Favorite />,
      title: 'Neurology',
      description: 'Expert neurological care for brain, spine, and nervous system disorders with advanced diagnostic and treatment options.',
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      color: '#6366f1',
      image: serviceImages.neurology || 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
  ];

  const services = showAllServices ? allServices : allServices.slice(0, 4);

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
          ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #1e293b 100%)'
          : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #ffffff 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: darkMode
            ? 'radial-gradient(circle at 30% 70%, rgba(20, 184, 166, 0.1) 0%, transparent 50%)'
            : 'radial-gradient(circle at 30% 70%, rgba(20, 184, 166, 0.15) 0%, transparent 50%)',
          zIndex: 0,
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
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
              }}
            >
              Featured{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Services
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
              Comprehensive healthcare services delivered by our expert medical team
            </Typography>
          </Box>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Grid container spacing={4} sx={{ mb: 8 }}>
            {services.map((service, index) => (
              <Grid item xs={12} sm={6} lg={3} key={index}>
                <ServiceCard service={service} darkMode={darkMode} index={index} />
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <Box sx={{ textAlign: 'center' }}>
            <AnimatedCTAButton 
              darkMode={darkMode}
              onClick={() => setShowAllServices(!showAllServices)}
            >
              {showAllServices ? 'Show Less Services' : 'Explore All Services'}
            </AnimatedCTAButton>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default ServicesSection;