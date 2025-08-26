import React, { useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import PremiumNavbar from './components/PremiumNavbar';
import GallerySection from './components/Gallery/GallerySection';
import HealthTipsSection from './components/HealthTips/HealthTipsSection';
import BlogSection from './components/Blog/BlogSection';
import CTABar from './components/CTA/CTABar';
import { HeroSection, AboutSection, ServicesSection, DoctorsTestimonialsSection, BookAppointmentSection, FooterSection } from './components';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: { main: '#14b8a6' },
    },
    typography: {
      fontFamily: 'Poppins, Inter, Arial, sans-serif',
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh' }}>
        <PremiumNavbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
        <Box id="home">
          <HeroSection darkMode={darkMode} />
        </Box>
        <Box id="about">
          <AboutSection darkMode={darkMode} />
        </Box>
        <Box id="services">
          <ServicesSection darkMode={darkMode} />
        </Box>
        <Box id="gallery">
          <GallerySection darkMode={darkMode} />
        </Box>
        <Box id="health-tips">
          <HealthTipsSection darkMode={darkMode} />
        </Box>
        <Box id="doctors">
          <DoctorsTestimonialsSection darkMode={darkMode} />
        </Box>
        <Box id="blog">
          <BlogSection darkMode={darkMode} />
        </Box>
        <CTABar darkMode={darkMode} />
        <Box id="appointment">
          <BookAppointmentSection darkMode={darkMode} />
        </Box>
        <Box id="contact">
          <FooterSection darkMode={darkMode} />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
