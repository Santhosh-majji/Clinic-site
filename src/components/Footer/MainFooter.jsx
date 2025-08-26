import React from 'react';
import { Box, Container, Grid, Typography, Link, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import { 
  LocalHospital, 
  Facebook,
  Instagram,
  LinkedIn,
  Twitter,
  Phone,
  Email,
  LocationOn,
  Schedule
} from '@mui/icons-material';

const MainFooter = ({ darkMode, isInView }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const columnVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];
  
  const services = [
    'Emergency Care',
    'Cardiology', 
    'Pediatrics',
    'Dermatology',
  ];

  const socialIcons = [
    { icon: <Facebook />, name: 'Facebook' },
    { icon: <Instagram />, name: 'Instagram' },
    { icon: <LinkedIn />, name: 'LinkedIn' },
    { icon: <Twitter />, name: 'Twitter' },
  ];

  return (
    <Box
      sx={{
        background: darkMode
          ? '#1e293b'
          : '#f8fafc',
        py: { xs: 6, md: 8 },
        borderTop: `1px solid ${darkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(100, 116, 139, 0.1)'}`,
      }}
    >

      <Container maxWidth="lg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Grid container spacing={4}>
            {/* Column 1 - Brand Info */}
            <Grid item xs={12} md={4}>
              <motion.div variants={columnVariants}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <LocalHospital 
                    sx={{ 
                      fontSize: '2rem', 
                      color: '#14b8a6',
                      mr: 1.5 
                    }} 
                  />
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      color: darkMode ? '#e2e8f0' : '#1e293b',
                      fontFamily: 'Poppins, sans-serif',
                    }}
                  >
                    MediCare Clinic
                  </Typography>
                </Box>
                
                <Typography
                  variant="body2"
                  sx={{
                    color: darkMode ? '#94a3b8' : '#64748b',
                    lineHeight: 1.6,
                    mb: 3,
                  }}
                >
                  Providing exceptional healthcare services with compassion and expertise since 2008.
                </Typography>
                
                {/* Social Media Icons */}
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {socialIcons.map((social, index) => (
                    <IconButton
                      key={index}
                      sx={{
                        color: darkMode ? '#94a3b8' : '#64748b',
                        '&:hover': {
                          color: '#14b8a6',
                          backgroundColor: 'rgba(20, 184, 166, 0.1)',
                        },
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  ))}
                </Box>
              </motion.div>
            </Grid>

            {/* Column 2 - Quick Links */}
            <Grid item xs={12} sm={6} md={2}>
              <motion.div variants={columnVariants}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: darkMode ? '#e2e8f0' : '#1e293b',
                    mb: 2,
                    fontSize: '1.1rem',
                  }}
                >
                  Quick Links
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {quickLinks.map((link, index) => (
                    <Link
                      key={index}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.getElementById(link.href.substring(1));
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      sx={{
                        color: darkMode ? '#94a3b8' : '#64748b',
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        '&:hover': {
                          color: '#14b8a6',
                        },
                      }}
                    >
                      {link.name}
                    </Link>
                  ))}
                </Box>
              </motion.div>
            </Grid>

            {/* Column 3 - Services */}
            <Grid item xs={12} sm={6} md={3}>
              <motion.div variants={columnVariants}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: darkMode ? '#e2e8f0' : '#1e293b',
                    mb: 2,
                    fontSize: '1.1rem',
                  }}
                >
                  Services
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {services.map((service, index) => (
                    <Typography
                      key={index}
                      sx={{
                        color: darkMode ? '#94a3b8' : '#64748b',
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        '&:hover': {
                          color: '#14b8a6',
                        },
                      }}
                    >
                      {service}
                    </Typography>
                  ))}
                </Box>
              </motion.div>
            </Grid>

            {/* Column 4 - Contact Info */}
            <Grid item xs={12} sm={6} md={3}>
              <motion.div variants={columnVariants}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: darkMode ? '#e2e8f0' : '#1e293b',
                    mb: 2,
                    fontSize: '1.1rem',
                  }}
                >
                  Contact Info
                </Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Phone sx={{ color: '#14b8a6', fontSize: '1.2rem' }} />
                    <Typography
                      sx={{
                        color: darkMode ? '#94a3b8' : '#64748b',
                        fontSize: '0.9rem',
                      }}
                    >
                      +91 987634 43210
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Email sx={{ color: '#14b8a6', fontSize: '1.2rem' }} />
                    <Typography
                      sx={{
                        color: darkMode ? '#94a3b8' : '#64748b',
                        fontSize: '0.9rem',
                      }}
                    >
                      info@medicareclinic.com
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                    <LocationOn sx={{ color: '#14b8a6', fontSize: '1.2rem', mt: 0.2 }} />
                    <Typography
                      sx={{
                        color: darkMode ? '#94a3b8' : '#64748b',
                        fontSize: '0.9rem',
                        lineHeight: 1.4,
                      }}
                    >
                      123 Healthcare Ave<br />Medical District, NY 10001
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Schedule sx={{ color: '#14b8a6', fontSize: '1.2rem' }} />
                    <Typography
                      sx={{
                        color: darkMode ? '#94a3b8' : '#64748b',
                        fontSize: '0.9rem',
                      }}
                    >
                      24/7 Emergency Care
                    </Typography>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default MainFooter;