import { Box, Typography, Button, Grid, Paper, useTheme } from '@mui/material';
import { motion, type Variants } from 'framer-motion';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';
import SyncAltIcon from '@mui/icons-material/SyncAlt';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { useNavigate } from 'react-router-dom';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
};

const pulseVariants: Variants = {
  initial: { scale: 1, opacity: 0.5 },
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.5, 0.8, 0.5],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export const DashboardPage = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();

  return (
    <Box
      component={motion.div as any}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      sx={{
        width: '100%',
        minHeight: 'calc(100vh - 100px)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        px: 2,
      }}
    >
      {/* Background Glows */}
      <Box
        component={motion.div as any}
        variants={pulseVariants}
        initial="initial"
        animate="animate"
        sx={{
          position: 'absolute',
          top: '-10%',
          left: '-5%',
          width: '500px',
          height: '500px',
          background: isDark
            ? 'radial-gradient(circle, rgba(255,102,0,0.15) 0%, rgba(0,0,0,0) 70%)'
            : 'radial-gradient(circle, rgba(255,102,0,0.1) 0%, rgba(255,255,255,0) 70%)',
          borderRadius: '50%',
          zIndex: 0,
        }}
      />
      <Box
        component={motion.div}
        variants={pulseVariants}
        initial="initial"
        animate="animate"
        sx={{
          position: 'absolute',
          bottom: '-20%',
          right: '-10%',
          width: '600px',
          height: '600px',
          background: isDark
            ? 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(0,0,0,0) 70%)'
            : 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, rgba(255,255,255,0) 70%)',
          borderRadius: '50%',
          zIndex: 0,
          animationDelay: '1.5s',
        }}
      />

      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          mt: { xs: 6, md: 10 },
          mb: { xs: 8, md: 12 },
        }}
      >
        <motion.div variants={itemVariants}>
          <Typography
            variant="h1"
            sx={{
              fontWeight: 900,
              fontSize: { xs: '3rem', md: '5rem' },
              letterSpacing: '-0.02em',
              mb: 2,
              background: isDark
                ? 'linear-gradient(135deg, #FFFFFF 0%, #A1A1AA 100%)'
                : 'linear-gradient(135deg, #111827 0%, #4B5563 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Manage Messaging System
          </Typography>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Typography
            variant="h5"
            color="text.secondary"
            sx={{ maxWidth: '800px', mx: 'auto', mb: 5, fontWeight: 400, lineHeight: 1.6 }}
          >
            The modern, blazing-fast web UI for RabbitMQ. Monitor queues, manage exchanges,
            and configure permissions seamlessly.
          </Typography>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Button
            variant="contained"
            size="large"
            endIcon={<PlayArrowRoundedIcon />}
            onClick={() => navigate('/queues')}
            sx={{
              px: 4,
              py: 2,
              borderRadius: '30px',
              fontSize: '1.1rem',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #FF8533 0%, #FF6600 100%)',
              boxShadow: '0 8px 24px rgba(255, 102, 0, 0.4)',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 12px 32px rgba(255, 102, 0, 0.5)',
              },
            }}
          >
            Get Started
          </Button>
        </motion.div>
      </Box>

      {/* Features Cards Section */}
      <Grid container spacing={4} sx={{ position: 'relative', zIndex: 1, px: { xs: 2, md: 8 } }}>
        {[
          {
            title: 'High Performance',
            description: 'Lightning fast metrics polling and real-time updates for your queues.',
            icon: <SpeedIcon sx={{ fontSize: 40, color: '#FF8533' }} />,
            delay: 0,
          },
          {
            title: 'Secure Access',
            description: 'Manage users and vhost permissions with granular control and modern security practices.',
            icon: <SecurityIcon sx={{ fontSize: 40, color: '#6366F1' }} />,
            delay: 0.1,
          },
          {
            title: 'Reliable Routing',
            description: 'Monitor message exchanges, bindings, and routing topologies seamlessly.',
            icon: <SyncAltIcon sx={{ fontSize: 40, color: '#10B981' }} />,
            delay: 0.2,
          },
        ].map((feature, index) => (
          <Grid size={{ xs: 12, md: 4 }} key={index}>
            <motion.div
              variants={itemVariants}
              whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300 } }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  borderRadius: 4,
                  background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.6)',
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
                  boxShadow: isDark
                    ? '0 10px 40px rgba(0,0,0,0.2)'
                    : '0 10px 40px rgba(0,0,0,0.05)',
                  transition: 'all 0.3s ease',
                }}
              >
                <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h5" fontWeight={700} mb={1}>
                  {feature.title}
                </Typography>
                <Typography color="text.secondary" lineHeight={1.6}>
                  {feature.description}
                </Typography>
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
