import React, { useRef } from 'react';
import { Box } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import DoctorsSection from './DoctorsSection';
import TestimonialsSection from './TestimonialsSection';

const DoctorsTestimonialsSection = ({ darkMode }) => {
  return (
    <Box>
      {/* Doctors Section */}
      <DoctorsSection darkMode={darkMode} />
      
      {/* Testimonials Section */}
      <TestimonialsSection darkMode={darkMode} />
    </Box>
  );
};

export default DoctorsTestimonialsSection;