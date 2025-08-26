import React, { useRef } from 'react';
import { Box } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import CTAStrip from './CTAStrip';
import MainFooter from './MainFooter';
import CopyrightBar from './CopyrightBar';

const FooterSection = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });

  return (
    <Box ref={ref} sx={{ position: 'relative' }}>
      {/* Premium CTA Strip */}
      <CTAStrip darkMode={darkMode} isInView={isInView} />
      
      {/* Enhanced Main Footer */}
      <MainFooter darkMode={darkMode} isInView={isInView} />
      
      {/* Premium Copyright Bar */}
      <CopyrightBar darkMode={darkMode} />
    </Box>
  );
};

export default FooterSection;