import React from 'react';
import { Box, Container, Typography, Link } from '@mui/material';
import { LocalHospital } from '@mui/icons-material';

const CopyrightBar = ({ darkMode }) => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      sx={{
        background: darkMode ? '#0f172a' : '#ffffff',
        borderTop: `1px solid ${darkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(100, 116, 139, 0.1)'}`,
        py: 3,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            textAlign: { xs: 'center', md: 'left' },
          }}
        >
          {/* Left - Copyright */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <LocalHospital sx={{ color: '#14b8a6', fontSize: '1.3rem' }} />
            <Typography
              variant="body2"
              sx={{
                color: darkMode ? '#94a3b8' : '#64748b',
                fontSize: '0.9rem',
              }}
            >
              © {currentYear} MediCare Clinic. All rights reserved.
            </Typography>
          </Box>

          {/* Right - Policy Links */}
          <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
            {[
              { name: 'Privacy Policy', href: '#' },
              { name: 'Terms', href: '#' },
              { name: 'Contact', href: '#contact' },
            ].map((link, index) => (
              <Link
                key={index}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith('#')) {
                    e.preventDefault();
                    const element = document.getElementById(link.href.substring(1));
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
                sx={{
                  color: darkMode ? '#94a3b8' : '#64748b',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  '&:hover': {
                    color: '#14b8a6',
                  },
                }}
              >
                {link.name}
              </Link>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default CopyrightBar;