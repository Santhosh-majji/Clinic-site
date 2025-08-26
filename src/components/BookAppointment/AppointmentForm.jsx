import React, { useState } from 'react';
import { 
  Box, 
  Card, 
  TextField, 
  Button, 
  MenuItem, 
  Typography,
  Snackbar,
  Alert,
  InputAdornment,
  Chip
} from '@mui/material';
import { motion } from 'framer-motion';
import { 
  Person, 
  Phone, 
  Email, 
  MedicalServices, 
  CalendarToday, 
  AccessTime 
} from '@mui/icons-material';

const AppointmentForm = ({ darkMode }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const services = [
    'General Consultation',
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'Dermatology',
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
  ];

  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    
    if (!formData.fullName || !formData.phone || !formData.email || !formData.service || !formData.date || !formData.time) {
      setSnackbar({
        open: true,
        message: 'Please fill in all required fields',
        severity: 'error'
      });
      return;
    }

    setTimeout(() => {
      setSnackbar({
        open: true,
        message: 'Appointment booked successfully! We will contact you soon.',
        severity: 'success'
      });
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        service: '',
        date: '',
        time: '',
      });
    }, 1000);
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <Card
        sx={{
          p: { xs: 4, md: 5 },
          background: darkMode
            ? 'rgba(30, 41, 59, 0.9)'
            : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(30px)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: darkMode
            ? '0 25px 50px rgba(0, 0, 0, 0.3)'
            : '0 25px 50px rgba(0, 0, 0, 0.1)',
        }}
      >
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: darkMode ? '#e2e8f0' : '#1e293b',
              mb: 1,
              fontFamily: 'Poppins, sans-serif',
              fontSize: { xs: '1.8rem', md: '2rem' },
            }}
          >
            Book Appointment
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: darkMode ? '#94a3b8' : '#64748b',
              fontSize: '1rem',
            }}
          >
            Fill out the form below and we'll get back to you shortly
          </Typography>
          
          {/* Popular Services */}
          <Box sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            <Typography
              variant="body2"
              sx={{
                color: darkMode ? '#94a3b8' : '#64748b',
                mr: 1,
                alignSelf: 'center',
              }}
            >
              Popular:
            </Typography>
            {['Cardiology', 'General'].map((service) => (
              <Chip
                key={service}
                label={service}
                size="small"
                onClick={() => setFormData({ ...formData, service })}
                sx={{
                  background: 'rgba(20, 184, 166, 0.1)',
                  color: '#14b8a6',
                  border: '1px solid rgba(20, 184, 166, 0.2)',
                  '&:hover': {
                    background: 'rgba(20, 184, 166, 0.2)',
                  },
                }}
              />
            ))}
          </Box>
        </Box>

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Name & Phone Row */}
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              style={{ flex: 1 }}
            >
              <TextField
                fullWidth
                label="Full Name"
                variant="outlined"
                value={formData.fullName}
                onChange={handleChange('fullName')}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person sx={{ color: '#14b8a6' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    '&:hover fieldset': { borderColor: '#14b8a6' },
                    '&.Mui-focused fieldset': { borderColor: '#14b8a6' },
                  },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#14b8a6' },
                }}
              />
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              style={{ flex: 1 }}
            >
              <TextField
                fullWidth
                label="Phone Number"
                variant="outlined"
                value={formData.phone}
                onChange={handleChange('phone')}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Phone sx={{ color: '#14b8a6' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    '&:hover fieldset': { borderColor: '#14b8a6' },
                    '&.Mui-focused fieldset': { borderColor: '#14b8a6' },
                  },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#14b8a6' },
                }}
              />
            </motion.div>
          </Box>

          {/* Email */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              variant="outlined"
              value={formData.email}
              onChange={handleChange('email')}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: '#14b8a6' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                  '&:hover fieldset': { borderColor: '#14b8a6' },
                  '&.Mui-focused fieldset': { borderColor: '#14b8a6' },
                },
                '& .MuiInputLabel-root.Mui-focused': { color: '#14b8a6' },
              }}
            />
          </motion.div>

          {/* Service */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <TextField
              fullWidth
              select
              label="Select Service"
              variant="outlined"
              value={formData.service}
              onChange={handleChange('service')}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MedicalServices sx={{ color: '#14b8a6' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                  '&:hover fieldset': { borderColor: '#14b8a6' },
                  '&.Mui-focused fieldset': { borderColor: '#14b8a6' },
                },
                '& .MuiInputLabel-root.Mui-focused': { color: '#14b8a6' },
              }}
            >
              {services.map((service) => (
                <MenuItem key={service} value={service}>
                  {service}
                </MenuItem>
              ))}
            </TextField>
          </motion.div>

          {/* Date and Time Row */}
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              style={{ flex: 1 }}
            >
              <TextField
                fullWidth
                label="Preferred Date"
                type="date"
                variant="outlined"
                value={formData.date}
                onChange={handleChange('date')}
                required
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarToday sx={{ color: '#14b8a6' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    '&:hover fieldset': { borderColor: '#14b8a6' },
                    '&.Mui-focused fieldset': { borderColor: '#14b8a6' },
                  },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#14b8a6' },
                }}
              />
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              style={{ flex: 1 }}
            >
              <TextField
                fullWidth
                select
                label="Preferred Time"
                variant="outlined"
                value={formData.time}
                onChange={handleChange('time')}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AccessTime sx={{ color: '#14b8a6' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '12px',
                    '&:hover fieldset': { borderColor: '#14b8a6' },
                    '&.Mui-focused fieldset': { borderColor: '#14b8a6' },
                  },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#14b8a6' },
                }}
              >
                {timeSlots.map((time) => (
                  <MenuItem key={time} value={time}>
                    {time}
                  </MenuItem>
                ))}
              </TextField>
            </motion.div>
          </Box>

          {/* Submit Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{
                background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                color: 'white',
                fontWeight: 700,
                padding: '16px',
                borderRadius: '12px',
                textTransform: 'none',
                fontSize: '1.1rem',
                fontFamily: 'Poppins, sans-serif',
                boxShadow: '0 8px 30px rgba(20, 184, 166, 0.4)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #0d9488 0%, #0891b2 100%)',
                  boxShadow: '0 12px 40px rgba(20, 184, 166, 0.6)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Book Appointment Now
            </Button>
          </motion.div>
        </Box>
      </Card>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </motion.div>
  );
};

export default AppointmentForm;