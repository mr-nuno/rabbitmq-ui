import { Box, Drawer, List, Toolbar, Typography } from '@mui/material';
import { Outlet } from 'react-router-dom';
import LayersIcon from '@mui/icons-material/Layers';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import PeopleIcon from '@mui/icons-material/People';
import LockIcon from '@mui/icons-material/Lock';
import { NavItem } from './NavItem';

const DRAWER_WIDTH = 220;

export const AppLayout = () => {
  return (
    <Box sx={{ display: 'flex' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
        }}
      >
        <Toolbar sx={{ mb: 2, mt: 1 }}>
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #FF8533 0%, #FF6600 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                boxShadow: '0 4px 12px rgba(255, 102, 0, 0.3)',
              }}
            >
              R
            </Box>
            <Typography
              variant="h6"
              fontWeight={800}
              noWrap
              sx={{
                background: 'linear-gradient(90deg, #F3F4F6 0%, #9CA3AF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.02em',
              }}
            >
              RabbitMQ UI
            </Typography>
          </Box>
        </Toolbar>
        <List>
          <NavItem to="/queues" label="Queues" icon={<LayersIcon />} />
          <NavItem to="/exchanges" label="Exchanges" icon={<SwapHorizIcon />} />
          <NavItem to="/users" label="Users" icon={<PeopleIcon />} />
          <NavItem to="/permissions" label="Permissions" icon={<LockIcon />} />
        </List>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3, minHeight: '100vh' }}>
        <Outlet />
      </Box>
    </Box>
  );
}
