import React from 'react';
import { Box, Typography, Rating } from '@mui/material';
import { motion } from 'framer-motion';
import { FormatQuote } from '@mui/icons-material';

const TestimonialCard = ({ testimonial, darkMode }) => {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Box
        sx={{
          position: 'relative',
          background: darkMode
            ? 'rgba(30, 41, 59, 0.6)'
            : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          borderRadius: { xs: '24px', md: '32px' },
          border: '1px solid rgba(255, 255, 255, 0.2)',
          p: { xs: 3, sm: 4, md: 6 },
          textAlign: 'center',
          boxShadow: darkMode
            ? '0 20px 60px rgba(0, 0, 0, 0.3)'
            : '0 20px 60px rgba(0, 0, 0, 0.1)',
          overflow: 'hidden',
          mx: { xs: 1, sm: 2, md: 0 },
        }}
      >
        {/* Quote Icon Watermark */}
        <FormatQuote
          sx={{
            position: 'absolute',
            top: { xs: 15, md: 20 },
            right: { xs: 20, md: 30 },
            fontSize: { xs: '3rem', md: '4rem' },
            color: darkMode ? 'rgba(20, 184, 166, 0.1)' : 'rgba(20, 184, 166, 0.15)',
            transform: 'rotate(15deg)',
            display: { xs: 'none', sm: 'block' },
          }}
        />

        {/* Patient Photo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Box
            sx={{
              position: 'relative',
              mb: 3,
              display: 'inline-block',
            }}
          >
            <Box
              component="img"
              src={testimonial.image}
              alt={testimonial.name}
              sx={{
                width: { xs: 70, md: 80 },
                height: { xs: 70, md: 80 },
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid #14b8a6',
                boxShadow: '0 0 20px rgba(20, 184, 166, 0.3)',
              }}
            />
          </Box>
        </motion.div>

        {/* Star Rating */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        >
          <Rating
            value={testimonial.rating}
            readOnly
            sx={{
              mb: 3,
              '& .MuiRating-iconFilled': {
                color: '#fbbf24',
              },
              '& .MuiRating-iconEmpty': {
                color: darkMode ? '#475569' : '#cbd5e1',
              },
            }}
          />
        </motion.div>

        {/* Review Text */}
        <Typography
          variant="body1"
          sx={{
            color: darkMode ? '#e2e8f0' : '#1e293b',
            fontSize: { xs: '1rem', sm: '1.1rem', md: '1.3rem' },
            lineHeight: 1.7,
            fontStyle: 'italic',
            mb: { xs: 3, md: 4 },
            fontWeight: 400,
            position: 'relative',
            zIndex: 1,
            px: { xs: 1, sm: 2, md: 0 },
          }}
        >
          "{testimonial.review}"
        </Typography>

        {/* Patient Info */}
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: darkMode ? '#e2e8f0' : '#1e293b',
              mb: 0.5,
              fontFamily: 'Poppins, sans-serif',
              fontSize: { xs: '1.1rem', md: '1.25rem' },
            }}
          >
            {testimonial.name}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: '#14b8a6',
              fontWeight: 500,
              fontSize: { xs: '0.9rem', md: '0.95rem' },
            }}
          >
            {testimonial.treatment}
          </Typography>
        </Box>

        {/* Decorative Elements */}
        <Box
          sx={{
            position: 'absolute',
            bottom: -20,
            left: -20,
            width: 100,
            height: 100,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.1), rgba(6, 182, 212, 0.1))',
            zIndex: 0,
          }}
        />
      </Box>
    </motion.div>
  );
};

export default TestimonialCard;