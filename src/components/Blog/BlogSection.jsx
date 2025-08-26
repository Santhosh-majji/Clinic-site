import React, { useRef } from 'react';
import { Box, Container, Typography, Grid, Card, CardMedia, CardContent, Chip, Button } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import { CalendarToday, Person, ArrowForward } from '@mui/icons-material';

const BlogSection = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  const articles = [
    {
      title: '10 Essential Health Tips for a Better Life',
      excerpt: 'Discover simple yet effective ways to improve your daily health routine and boost your overall well-being.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      author: 'Dr. Sarah Johnson',
      date: 'March 15, 2024',
      category: 'Wellness',
      readTime: '5 min read'
    },
    {
      title: 'Understanding Heart Health: Prevention is Key',
      excerpt: 'Learn about cardiovascular health, risk factors, and preventive measures to keep your heart strong and healthy.',
      image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      author: 'Dr. Michael Chen',
      date: 'March 12, 2024',
      category: 'Cardiology',
      readTime: '7 min read'
    },
    {
      title: 'Mental Health Matters: Breaking the Stigma',
      excerpt: 'Addressing mental health concerns and the importance of seeking professional help when needed.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      author: 'Dr. Emily Rodriguez',
      date: 'March 10, 2024',
      category: 'Mental Health',
      readTime: '6 min read'
    }
  ];

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 8, md: 12 },
        background: darkMode
          ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '2.8rem' },
                fontWeight: 700,
                color: darkMode ? '#e2e8f0' : '#1e293b',
                fontFamily: 'Poppins, sans-serif',
                mb: 2,
              }}
            >
              Health{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Articles
              </Box>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: darkMode ? '#94a3b8' : '#64748b',
                fontSize: '1.1rem',
                maxWidth: '600px',
                margin: '0 auto',
              }}
            >
              Stay informed with the latest health insights and medical advice
            </Typography>
          </Box>
        </motion.div>

        <Grid container spacing={4}>
          {articles.map((article, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    background: darkMode
                      ? 'rgba(30, 41, 59, 0.6)'
                      : 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '20px',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={article.image}
                    alt={article.title}
                  />
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <Chip
                        label={article.category}
                        size="small"
                        sx={{
                          background: 'rgba(20, 184, 166, 0.1)',
                          color: '#14b8a6',
                          border: '1px solid rgba(20, 184, 166, 0.2)',
                        }}
                      />
                      <Typography variant="caption" sx={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
                        {article.readTime}
                      </Typography>
                    </Box>

                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        color: darkMode ? '#e2e8f0' : '#1e293b',
                        mb: 2,
                        fontFamily: 'Poppins, sans-serif',
                      }}
                    >
                      {article.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: darkMode ? '#cbd5e1' : '#475569',
                        lineHeight: 1.6,
                        mb: 3,
                      }}
                    >
                      {article.excerpt}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <Person sx={{ fontSize: '1rem', color: '#14b8a6' }} />
                          <Typography variant="caption" sx={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
                            {article.author}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CalendarToday sx={{ fontSize: '1rem', color: '#14b8a6' }} />
                          <Typography variant="caption" sx={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
                            {article.date}
                          </Typography>
                        </Box>
                      </Box>

                      <Button
                        size="small"
                        endIcon={<ArrowForward />}
                        sx={{
                          color: '#14b8a6',
                          fontWeight: 600,
                          textTransform: 'none',
                          '&:hover': {
                            background: 'rgba(20, 184, 166, 0.1)',
                          },
                        }}
                      >
                        Read More
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default BlogSection;