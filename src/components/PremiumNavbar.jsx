import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  useTheme,
  useMediaQuery,
  Switch,
  styled,
  Chip
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  LightMode,
  DarkMode,
  LocalHospital,
  Phone,
  KeyboardArrowDown
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const StyledAppBar = styled(AppBar)(({ darkMode, scrolled }) => ({
  background: scrolled
    ? darkMode
      ? 'rgba(15, 23, 42, 0.95)'
      : 'rgba(255, 255, 255, 0.95)'
    : 'transparent',
  backdropFilter: scrolled ? 'blur(20px)' : 'none',
  boxShadow: scrolled
    ? darkMode
      ? '0 8px 32px rgba(0, 0, 0, 0.3)'
      : '0 8px 32px rgba(0, 0, 0, 0.1)'
    : 'none',
  borderBottom: scrolled
    ? `1px solid ${darkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(100, 116, 139, 0.1)'}`
    : 'none',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  zIndex: 1200,
}));

const NavLink = styled(Button)(({ darkMode, scrolled, active }) => ({
  color: scrolled
    ? darkMode
      ? active ? '#14b8a6' : '#e2e8f0'
      : active ? '#14b8a6' : '#1e293b'
    : active ? '#14b8a6' : '#14b8a6',
  fontWeight: active ? 700 : 500,
  fontSize: '0.95rem',
  textTransform: 'none',
  margin: '0 4px',
  padding: { xs: '8px 12px', md: '12px 20px' },
  borderRadius: '12px',
  position: 'relative',
  fontFamily: 'Poppins, sans-serif',
  background: active
    ? scrolled
      ? darkMode
        ? 'rgba(20, 184, 166, 0.1)'
        : 'rgba(20, 184, 166, 0.08)'
      : 'rgba(255, 255, 255, 0.15)'
    : 'transparent',
  backdropFilter: active ? 'blur(10px)' : 'none',
  border: active ? '1px solid rgba(20, 184, 166, 0.2)' : '1px solid transparent',
  '&::before': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: '50%',
    width: active ? '80%' : '0%',
    height: '2px',
    background: 'linear-gradient(90deg, #14b8a6, #06b6d4)',
    borderRadius: '2px',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    transform: 'translateX(-50%)',
  },
  '&:hover': {
    background: scrolled
      ? darkMode
        ? 'rgba(20, 184, 166, 0.1)'
        : 'rgba(20, 184, 166, 0.08)'
      : 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(10px)',
    transform: 'translateY(-2px)',
    '&::before': {
      width: '80%',
    },
  },
}));

const CTAButton = styled(Button)(({ darkMode, scrolled }) => ({
  background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
  color: 'white',
  fontWeight: 700,
  padding: '12px 24px',
  borderRadius: '50px',
  textTransform: 'none',
  fontFamily: 'Poppins, sans-serif',
  fontSize: '0.95rem',
  boxShadow: '0 4px 20px rgba(20, 184, 166, 0.4)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
    transition: 'left 0.5s',
  },
  '&:hover': {
    transform: 'scale(1.05) translateY(-2px)',
    boxShadow: '0 8px 30px rgba(20, 184, 166, 0.6)',
    background: 'linear-gradient(135deg, #0d9488 0%, #0891b2 100%)',
    '&::before': {
      left: '100%',
    },
  },
}));

const MobileDrawer = styled(Drawer)(({ darkMode }) => ({
  zIndex: 1300,
  '& .MuiDrawer-paper': {
    background: darkMode
      ? 'rgba(15, 23, 42, 0.98)'
      : 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(30px)',
    border: 'none',
    width: 320,
    right: 0,
    zIndex: 1300,
  },
  '& .MuiBackdrop-root': {
    zIndex: 1250,
  },
}));

const PremiumNavbar = ({ darkMode, toggleDarkMode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Doctors', id: 'doctors' },
    { name: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.id);
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const drawer = (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Mobile Header */}
      <Box sx={{ p: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
            <LocalHospital sx={{ color: '#14b8a6', fontSize: '2rem' }} />
          </motion.div>
          <Typography 
            variant="h6" 
            sx={{ 
              color: darkMode ? '#e2e8f0' : '#1e293b', 
              fontWeight: 800,
              fontFamily: 'Poppins, sans-serif'
            }}
          >
            MediCare
          </Typography>
        </Box>
        <IconButton 
          onClick={handleDrawerToggle} 
          sx={{ 
            color: darkMode ? '#e2e8f0' : '#1e293b',
            background: darkMode ? 'rgba(226, 232, 240, 0.1)' : 'rgba(30, 41, 59, 0.1)',
            '&:hover': {
              background: 'rgba(20, 184, 166, 0.1)',
              transform: 'rotate(90deg)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Mobile Navigation */}
      <List sx={{ px: 3 }}>
        {navItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <ListItem 
              button 
              onClick={() => {
                scrollToSection(item.id);
                handleDrawerToggle();
              }}
              sx={{
                borderRadius: '16px',
                mb: 1,
                background: activeSection === item.id
                  ? 'rgba(20, 184, 166, 0.1)'
                  : 'transparent',
                border: activeSection === item.id
                  ? '1px solid rgba(20, 184, 166, 0.2)'
                  : '1px solid transparent',
                '&:hover': {
                  background: 'rgba(20, 184, 166, 0.1)',
                  transform: 'translateX(8px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <ListItemText 
                primary={item.name} 
                sx={{ 
                  '& .MuiTypography-root': { 
                    fontWeight: activeSection === item.id ? 700 : 500,
                    fontFamily: 'Poppins, sans-serif',
                    color: activeSection === item.id
                      ? '#14b8a6'
                      : darkMode ? '#e2e8f0' : '#1e293b',
                  }
                }} 
              />
              {activeSection === item.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500 }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: '#14b8a6',
                    }}
                  />
                </motion.div>
              )}
            </ListItem>
          </motion.div>
        ))}
        
        {/* Mobile CTA */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <ListItem sx={{ mt: 3, px: 0 }}>
            <CTAButton 
              fullWidth 
              onClick={() => {
                const element = document.getElementById('appointment');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
                handleDrawerToggle();
              }}
            >
              <Phone sx={{ mr: 1, fontSize: '1.2rem' }} />
              Book Appointment
            </CTAButton>
          </ListItem>
        </motion.div>
      </List>

      {/* Mobile Theme Toggle */}
      <Box sx={{ p: 3, mt: 2 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            p: 2,
            background: darkMode
              ? 'rgba(30, 41, 59, 0.6)'
              : 'rgba(248, 250, 252, 0.8)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <LightMode sx={{ color: darkMode ? '#64748b' : '#14b8a6', fontSize: '1.2rem' }} />
          <Switch
            checked={darkMode}
            onChange={toggleDarkMode}
            sx={{
              '& .MuiSwitch-thumb': { 
                backgroundColor: darkMode ? '#14b8a6' : '#06b6d4',
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
              },
              '& .MuiSwitch-track': { 
                backgroundColor: 'rgba(148, 163, 184, 0.3)',
              },
            }}
          />
          <DarkMode sx={{ color: darkMode ? '#14b8a6' : '#64748b', fontSize: '1.2rem' }} />
        </Box>
      </Box>
    </motion.div>
  );

  return (
    <>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <StyledAppBar position="fixed" darkMode={darkMode} scrolled={scrolled}>
          <Toolbar sx={{ justifyContent: 'space-between', py: { xs: 0.5, md: 1 }, px: { xs: 1, sm: 2, md: 4 }, minHeight: { xs: 56, md: 64 } }}>
            {/* Logo Section */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
                <motion.div 
                  whileHover={{ rotate: 360 }} 
                  transition={{ duration: 0.6 }}
                >
                  <LocalHospital 
                    sx={{ 
                      color: scrolled 
                        ? '#14b8a6'
                        : 'white', 
                      fontSize: { xs: 24, sm: 28, md: 32 },
                      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                    }} 
                  />
                </motion.div>
                <Box>
                  <Typography 
                    variant="h5" 
                    sx={{ 
                      fontWeight: 800, 
                      color: scrolled 
                        ? darkMode ? '#e2e8f0' : '#1e293b'
                        : '#14b8a6', 
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: { xs: '1rem', sm: '1.2rem', md: '1.5rem' },
                      lineHeight: 1,
                      textShadow: scrolled ? 'none' : '0 2px 4px rgba(0,0,0,0.2)',
                    }}
                  >
                    MediCare
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: scrolled
                        ? darkMode ? '#94a3b8' : '#64748b'
                        : '#06b6d4',
                      fontSize: { xs: '0.6rem', sm: '0.7rem' },
                      fontWeight: 500,
                      textShadow: scrolled ? 'none' : '0 1px 2px rgba(0,0,0,0.2)',
                    }}
                  >
                    Premium Healthcare
                  </Typography>
                </Box>
              </Box>
            </motion.div>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { sm: 0.5, md: 1 } }}>
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ y: -2 }}
                  >
                    <NavLink 
                      darkMode={darkMode} 
                      scrolled={scrolled}
                      active={activeSection === item.id}
                      onClick={() => scrollToSection(item.id)}
                    >
                      {item.name}
                    </NavLink>
                  </motion.div>
                ))}
              </Box>
            )}

            {/* Right Section */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5, md: 2 } }}>
              {/* Theme Toggle */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
              >
                <Box 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center',
                    background: scrolled
                      ? darkMode
                        ? 'rgba(30, 41, 59, 0.6)'
                        : 'rgba(248, 250, 252, 0.8)'
                      : 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '50px',
                    p: { xs: 0.5, md: 1 },
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                  }}
                >
                  <LightMode 
                    sx={{ 
                      color: scrolled 
                        ? darkMode ? '#64748b' : '#14b8a6'
                        : '#14b8a6', 
                      mr: 1,
                      fontSize: { xs: '1rem', md: '1.1rem' },
                      filter: scrolled ? 'none' : 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))',
                    }} 
                  />
                  <Switch
                    checked={darkMode}
                    onChange={toggleDarkMode}
                    size="small"
                    sx={{
                      '& .MuiSwitch-thumb': { 
                        backgroundColor: darkMode ? '#14b8a6' : '#06b6d4',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                      },
                      '& .MuiSwitch-track': { 
                        backgroundColor: 'rgba(148, 163, 184, 0.3)',
                      },
                    }}
                  />
                  <DarkMode 
                    sx={{ 
                      color: scrolled 
                        ? darkMode ? '#14b8a6' : '#64748b'
                        : '#06b6d4', 
                      ml: 1,
                      fontSize: { xs: '1rem', md: '1.1rem' },
                      filter: scrolled ? 'none' : 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))',
                    }} 
                  />
                </Box>
              </motion.div>

              {/* Desktop CTA */}
              {!isMobile && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7, type: 'spring' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <CTAButton 
                    darkMode={darkMode} 
                    scrolled={scrolled}
                    onClick={() => {
                      const element = document.getElementById('appointment');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    <Phone sx={{ mr: 1, fontSize: { xs: '1rem', md: '1.1rem' } }} />
                    <Box component="span" sx={{ display: { xs: 'none', xl: 'inline' } }}>Book </Box>Now
                  </CTAButton>
                </motion.div>
              )}

              {/* Mobile Menu Button */}
              {isMobile && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <IconButton 
                    onClick={handleDrawerToggle} 
                    sx={{ 
                      color: scrolled 
                        ? darkMode ? '#e2e8f0' : '#1e293b'
                        : '#14b8a6',
                      background: scrolled
                        ? darkMode
                          ? 'rgba(30, 41, 59, 0.6)'
                          : 'rgba(248, 250, 252, 0.8)'
                        : 'rgba(255, 255, 255, 0.15)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      '&:hover': {
                        background: 'rgba(20, 184, 166, 0.1)',
                        transform: 'rotate(90deg)',
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <MenuIcon />
                  </IconButton>
                </motion.div>
              )}
            </Box>
          </Toolbar>
        </StyledAppBar>
      </motion.div>

      {/* Mobile Drawer */}
      <MobileDrawer 
        variant="temporary" 
        anchor="right"
        open={mobileOpen} 
        onClose={handleDrawerToggle}
        darkMode={darkMode}
        ModalProps={{ keepMounted: true }}
      >
        <AnimatePresence>
          {mobileOpen && drawer}
        </AnimatePresence>
      </MobileDrawer>
    </>
  );
};

export default PremiumNavbar;