import React, { useState } from 'react';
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
  styled
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  LightMode,
  DarkMode,
  LocalHospital
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const StyledAppBar = styled(AppBar)(({ darkMode }) => ({
  background: darkMode 
    ? 'linear-gradient(135deg, #0f4c75 0%, #3282b8 100%)'
    : 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
  backdropFilter: 'blur(20px)',
  boxShadow: '0 8px 32px rgba(20, 184, 166, 0.15)',
  borderRadius: '0 0 24px 24px',
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const NavLink = styled(Button)({
  color: 'white',
  fontWeight: 500,
  fontSize: '0.95rem',
  textTransform: 'none',
  margin: '0 8px',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -4,
    left: '50%',
    width: 0,
    height: 2,
    background: 'linear-gradient(90deg, #ffffff, #e0f2fe)',
    transition: 'all 0.3s ease',
    transform: 'translateX(-50%)',
  },
  '&:hover::after': {
    width: '80%',
  },
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    transform: 'translateY(-1px)',
  },
});

const CTAButton = styled(Button)({
  background: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
  color: 'white',
  fontWeight: 600,
  padding: '10px 24px',
  borderRadius: '50px',
  textTransform: 'none',
  boxShadow: '0 4px 20px rgba(245, 158, 11, 0.3)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'scale(1.05) translateY(-2px)',
    boxShadow: '0 8px 30px rgba(245, 158, 11, 0.4)',
    background: 'linear-gradient(135deg, #f59e0b 0%, #dc2626 100%)',
  },
});

const MobileDrawer = styled(Drawer)({
  '& .MuiDrawer-paper': {
    background: 'rgba(20, 184, 166, 0.95)',
    backdropFilter: 'blur(20px)',
    border: 'none',
    width: 280,
  },
});

const PremiumNavbar = ({ darkMode, toggleDarkMode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const navItems = ['Home', 'Services', 'About', 'Doctors', 'Contact'];

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const drawer = (
    <motion.div
      initial={{ x: '-100%' }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
          MediCare+
        </Typography>
        <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <List>
        {navItems.map((item, index) => (
          <motion.div
            key={item}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <ListItem button onClick={handleDrawerToggle}>
              <ListItemText 
                primary={item} 
                sx={{ color: 'white', '& .MuiTypography-root': { fontWeight: 500 }}} 
              />
            </ListItem>
          </motion.div>
        ))}
        <ListItem sx={{ mt: 2 }}>
          <CTAButton fullWidth onClick={handleDrawerToggle}>
            Book Appointment
          </CTAButton>
        </ListItem>
      </List>
    </motion.div>
  );

  return (
    <>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <StyledAppBar position="fixed" darkMode={darkMode}>
          <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                <LocalHospital sx={{ color: 'white', fontSize: 32 }} />
              </motion.div>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'white', fontFamily: 'Poppins, sans-serif' }}>
                MediCare+
              </Typography>
            </Box>

            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {navItems.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <NavLink>{item}</NavLink>
                  </motion.div>
                ))}
              </Box>
            )}

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <LightMode sx={{ color: 'white', mr: 1 }} />
                <Switch
                  checked={darkMode}
                  onChange={toggleDarkMode}
                  sx={{
                    '& .MuiSwitch-thumb': { backgroundColor: darkMode ? '#0f4c75' : '#14b8a6' },
                    '& .MuiSwitch-track': { backgroundColor: 'rgba(255, 255, 255, 0.3)' },
                  }}
                />
                <DarkMode sx={{ color: 'white', ml: 1 }} />
              </Box>

              {!isMobile && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                >
                  <CTAButton>Book Appointment</CTAButton>
                </motion.div>
              )}

              {isMobile && (
                <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
                  <MenuIcon />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </StyledAppBar>
      </motion.div>

      <MobileDrawer variant="temporary" open={mobileOpen} onClose={handleDrawerToggle}>
        {drawer}
      </MobileDrawer>
    </>
  );
};

export default PremiumNavbar;