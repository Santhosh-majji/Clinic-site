import React, { useState, useRef, useEffect } from 'react';
import { Box, Container, Typography, IconButton } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import { 
  PlayArrow, 
  Pause,
  WaterDrop,
  FitnessCenter,
  Restaurant,
  Bedtime,
  Psychology
} from '@mui/icons-material';

const HealthTipsSection = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [currentTip, setCurrentTip] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const healthTips = [
    {
      icon: <WaterDrop />,
      title: 'Morning Hydration',
      benefit: 'Instant Energy Boost',
      description: 'Start with water to rehydrate after 8 hours and kickstart metabolism.',
      steps: ['Keep glass by bedside', 'Drink before coffee', 'Add lemon for vitamin C'],
      image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      color: '#06b6d4',
      impact: '+25% Energy'
    },
    {
      icon: <FitnessCenter />,
      title: 'Desk Stretches',
      benefit: 'Reduce Back Pain',
      description: 'Simple movements to relieve tension from prolonged sitting.',
      steps: ['Set 2-hour timer', '5 neck rolls each way', '10 shoulder shrugs', 'Spinal twists'],
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      color: '#10b981',
      impact: '-60% Stiffness'
    },
    {
      icon: <Restaurant />,
      title: 'Rainbow Eating',
      benefit: 'Stronger Immunity',
      description: 'Different colors provide unique antioxidants and vitamins.',
      steps: ['Red: tomatoes, peppers', 'Orange: carrots, oranges', 'Green: spinach, broccoli', 'Purple: berries, eggplant'],
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      color: '#f59e0b',
      impact: '+40% Nutrients'
    },
    {
      icon: <Bedtime />,
      title: 'Phone-Free Sleep',
      benefit: 'Better Sleep Quality',
      description: 'Blue light disrupts melatonin production and sleep cycles.',
      steps: ['Charge phone outside', 'Use analog alarm', 'Read before bed', 'Meditate 10 minutes'],
      image: 'https://images.unsplash.com/photo-1520206183501-b80df61043c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      color: '#8b5cf6',
      impact: '+2 Hours Deep Sleep'
    },
    {
      icon: <Psychology />,
      title: '4-7-8 Breathing',
      benefit: 'Instant Calm',
      description: 'Activates parasympathetic nervous system to reduce stress.',
      steps: ['Inhale for 4 counts', 'Hold for 7 counts', 'Exhale for 8 counts', 'Repeat 3-4 times'],
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      color: '#ec4899',
      impact: '-50% Stress'
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setCurrentTip(current => (current + 1) % healthTips.length);
          return 0;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, healthTips.length]);

  const current = healthTips[currentTip];

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 6, md: 8 },
        background: darkMode
          ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '2.8rem' },
                fontWeight: 700,
                color: darkMode ? '#e2e8f0' : '#1e293b',
                fontFamily: 'Poppins, sans-serif',
                mb: 1,
              }}
            >
              Daily Health{' '}
              <Box
                component="span"
                sx={{
                  background: `linear-gradient(135deg, ${current.color}, #06b6d4)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Tips
              </Box>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: darkMode ? '#94a3b8' : '#64748b',
                fontSize: '1.1rem',
                maxWidth: '500px',
                margin: '0 auto',
              }}
            >
              Simple habits that make a big difference
            </Typography>
          </Box>
        </motion.div>

        {/* Main Content */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, alignItems: 'stretch' }}>
          {/* Left: Tip Card */}
          <Box sx={{ flex: 1 }}>
            <motion.div
              key={currentTip}
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Box
                sx={{
                  background: darkMode
                    ? 'rgba(30, 41, 59, 0.6)'
                    : 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '24px',
                  border: `2px solid ${current.color}30`,
                  p: 4,
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: `0 20px 40px ${current.color}15`,
                  height: '100%',
                }}
              >
                {/* Progress Bar */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    height: '3px',
                    width: `${progress}%`,
                    background: `linear-gradient(90deg, ${current.color}, #06b6d4)`,
                    transition: 'width 0.1s linear',
                    borderRadius: '0 0 3px 0',
                  }}
                />

                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3, mb: 3 }}>
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '16px',
                      background: `linear-gradient(135deg, ${current.color}, #06b6d4)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '1.8rem',
                      flexShrink: 0,
                    }}
                  >
                    {current.icon}
                  </Box>
                  
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        color: darkMode ? '#e2e8f0' : '#1e293b',
                        fontFamily: 'Poppins, sans-serif',
                        fontSize: '1.4rem',
                        mb: 0.5,
                        lineHeight: 1.2,
                      }}
                    >
                      {current.title}
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        color: current.color,
                        fontWeight: 600,
                        fontSize: '1rem',
                      }}
                    >
                      {current.benefit}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      background: `${current.color}15`,
                      color: current.color,
                      px: 2,
                      py: 0.5,
                      borderRadius: '12px',
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      border: `1px solid ${current.color}30`,
                    }}
                  >
                    {current.impact}
                  </Box>
                </Box>

                <Typography
                  variant="body1"
                  sx={{
                    color: darkMode ? '#cbd5e1' : '#475569',
                    fontSize: '1rem',
                    lineHeight: 1.6,
                    mb: 3,
                  }}
                >
                  {current.description}
                </Typography>

                {/* Steps Preview */}
                <Box>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      color: darkMode ? '#94a3b8' : '#64748b',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      mb: 2,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    Quick Steps
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {current.steps.slice(0, 3).map((step, index) => (
                      <Box
                        key={index}
                        sx={{
                          background: darkMode ? 'rgba(148, 163, 184, 0.1)' : 'rgba(100, 116, 139, 0.1)',
                          color: darkMode ? '#cbd5e1' : '#475569',
                          px: 2,
                          py: 0.5,
                          borderRadius: '8px',
                          fontSize: '0.85rem',
                          border: '1px solid rgba(148, 163, 184, 0.2)',
                        }}
                      >
                        {index + 1}. {step.split(' ').slice(0, 3).join(' ')}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            </motion.div>
          </Box>

          {/* Right: Visual Guide */}
          <Box sx={{ flex: 1 }}>
            <motion.div
              key={currentTip}
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Image */}
                <Box
                  sx={{
                    width: '100%',
                    height: 200,
                    borderRadius: '20px',
                    backgroundImage: `url(${current.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    border: `3px solid ${current.color}30`,
                    mb: 3,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: `linear-gradient(transparent, ${current.color}90)`,
                      p: 2,
                      color: 'white',
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {current.benefit}
                    </Typography>
                  </Box>
                </Box>

                {/* Steps */}
                <Box
                  sx={{
                    background: darkMode
                      ? 'rgba(30, 41, 59, 0.4)'
                      : 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    border: `1px solid ${current.color}20`,
                    p: 3,
                    flex: 1,
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{
                      color: current.color,
                      fontSize: '1rem',
                      fontWeight: 700,
                      mb: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    ✨ How to do it
                  </Typography>

                  {current.steps.map((step, index) => (
                    <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                      <Box
                        sx={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          background: current.color,
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          flexShrink: 0,
                          mt: 0.2,
                        }}
                      >
                        {index + 1}
                      </Box>
                      <Typography
                        variant="body2"
                        sx={{
                          color: darkMode ? '#cbd5e1' : '#475569',
                          fontSize: '0.95rem',
                          lineHeight: 1.5,
                        }}
                      >
                        {step}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </motion.div>
          </Box>
        </Box>

        {/* Controls */}
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 6, gap: 3 }}>
          <IconButton
            onClick={() => setIsPlaying(!isPlaying)}
            sx={{
              background: `linear-gradient(135deg, ${current.color}, #06b6d4)`,
              color: 'white',
              width: 50,
              height: 50,
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: `0 8px 20px ${current.color}40`,
              },
            }}
          >
            {isPlaying ? <Pause /> : <PlayArrow />}
          </IconButton>

          <Box sx={{ display: 'flex', gap: 1 }}>
            {healthTips.map((_, index) => (
              <Box
                key={index}
                onClick={() => {
                  setCurrentTip(index);
                  setProgress(0);
                }}
                sx={{
                  width: index === currentTip ? 36 : 10,
                  height: 10,
                  borderRadius: '5px',
                  background: index === currentTip 
                    ? current.color
                    : darkMode ? 'rgba(148, 163, 184, 0.3)' : 'rgba(100, 116, 139, 0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HealthTipsSection;