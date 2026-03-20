import { Box, Drawer, List, Toolbar, Typography } from '@mui/material';
import { Outlet } from 'react-router-dom';
import LayersIcon from '@mui/icons-material/Layers';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import { NavItem } from './NavItem';

const DRAWER_WIDTH = 220;

export function AppLayout() {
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
        <Toolbar>
          <Typography variant="h6" color="primary" fontWeight={700} noWrap>
            RabbitMQ UI
          </Typography>
        </Toolbar>
        <List>
          <NavItem to="/queues" label="Queues" icon={<LayersIcon />} />
          <NavItem to="/exchanges" label="Exchanges" icon={<SwapHorizIcon />} />
        </List>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3, minHeight: '100vh' }}>
        <Outlet />
      </Box>
    </Box>
  );
}
