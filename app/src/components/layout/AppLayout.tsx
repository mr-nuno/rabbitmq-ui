import { useState } from 'react';
import { Box, Drawer, List, Toolbar, Typography, Tooltip, Menu, MenuItem, ListItemText, Button } from '@mui/material';
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded';
import CheckIcon from '@mui/icons-material/Check';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import { Outlet, useNavigate } from 'react-router-dom';
import LayersIcon from '@mui/icons-material/Layers';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import PeopleIcon from '@mui/icons-material/People';
import LockIcon from '@mui/icons-material/Lock';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import WbSunnyRoundedIcon from '@mui/icons-material/WbSunnyRounded';
import NightsStayRoundedIcon from '@mui/icons-material/NightsStayRounded';
import { NavItem } from './NavItem';
import { useThemeContext } from '@theme';
import { useAuthContext } from '@auth';

const DRAWER_WIDTH = 220;

export const AppLayout = () => {
  const { themeSetting, setThemeSetting } = useThemeContext();
  const { logout, credentials } = useAuthContext();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleLogout = () => {
    logout();
    void navigate('/login', { replace: true });
  };

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

  const handleSelect = (setting: 'light' | 'dark' | 'system') => {
    setThemeSetting(setting);
    handleCloseMenu();
  };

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
        <Toolbar sx={{ mb: 2, mt: 1, display: 'flex', pr: 2 }}>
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
              sx={(theme) => ({
                background: theme.palette.mode === 'dark'
                  ? 'linear-gradient(90deg, #F3F4F6 0%, #9CA3AF 100%)'
                  : 'linear-gradient(90deg, #111827 0%, #4B5563 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.02em',
              })}
            >
              RabbitMQ UI
            </Typography>
          </Box>
        </Toolbar>
        <List>
          <NavItem to="/" label="Dashboard" icon={<HomeRoundedIcon />} />
          <NavItem to="/queues" label="Queues" icon={<LayersIcon />} />
          <NavItem to="/exchanges" label="Exchanges" icon={<SwapHorizIcon />} />
          <NavItem to="/users" label="Users" icon={<PeopleIcon />} />
          <NavItem to="/permissions" label="Permissions" icon={<LockIcon />} />
        </List>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: 3, pt: 3, pb: 0 }}>
          <Tooltip title={`Signed in as ${credentials?.username}`} placement="left">
            <Button
              onClick={handleLogout}
              startIcon={<LogoutRoundedIcon />}
              sx={{
                height: 40,
                px: 2,
                borderRadius: '20px',
                bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#ffffff',
                color: 'text.primary',
                boxShadow: (theme) => theme.palette.mode === 'dark' ? '0 4px 12px rgba(0,0,0,0.2)' : '0 2px 8px rgba(0,0,0,0.08)',
                border: (theme) => `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
                backdropFilter: 'blur(8px)',
                textTransform: 'none',
                fontWeight: 600,
                mr: 1,
                '&:hover': { bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.02)' },
              }}
            >
              {credentials?.username}
            </Button>
          </Tooltip>
          <Tooltip title="Theme settings" placement="left">
            <Button 
              onClick={handleOpenMenu} 
              sx={{ 
                height: 40,
                px: 2,
                pl: 1.5,
                borderRadius: '20px',
                bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#ffffff', 
                color: 'text.primary',
                boxShadow: (theme) => theme.palette.mode === 'dark' ? '0 4px 12px rgba(0,0,0,0.2)' : '0 2px 8px rgba(0,0,0,0.08)', 
                border: (theme) => `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}`,
                backdropFilter: 'blur(8px)',
                textTransform: 'none',
                fontWeight: 600,
                '&:hover': { bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.02)' } 
              }}
              startIcon={
                themeSetting === 'light' ? <WbSunnyRoundedIcon sx={{ color: '#FCD34D' }} /> : 
                themeSetting === 'dark' ? <NightsStayRoundedIcon sx={{ color: '#6366F1' }} /> : 
                <ComputerRoundedIcon sx={{ color: 'text.secondary' }} />
              }
              endIcon={<KeyboardArrowDownRoundedIcon sx={{ color: 'text.secondary', ml: -0.5 }} />}
            >
              {themeSetting === 'light' ? 'Light' : themeSetting === 'dark' ? 'Dark' : 'System'}
            </Button>
          </Tooltip>
          <Menu 
            anchorEl={anchorEl} 
            open={Boolean(anchorEl)} 
            onClose={handleCloseMenu} 
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} 
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            slotProps={{
              paper: {
                elevation: 0,
                sx: {
                  mt: 1.5,
                  minWidth: 180,
                  borderRadius: 3,
                  bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(17, 24, 39, 0.8)' : 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(12px)',
                  border: (theme) => `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
                  boxShadow: (theme) => theme.palette.mode === 'dark' ? '0 10px 40px rgba(0,0,0,0.5)' : '0 10px 40px rgba(0,0,0,0.1)',
                  '& .MuiMenuItem-root': {
                    borderRadius: 2,
                    mx: 1,
                    my: 0.5,
                    px: 2,
                    py: 1.2,
                    gap: 1.5,
                    '&:hover': {
                      bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                    }
                  }
                },
              }
            }}
          >
            <MenuItem onClick={() => handleSelect('light')} selected={themeSetting === 'light'}>
              <WbSunnyRoundedIcon sx={{ color: '#FCD34D' }} />
              <ListItemText primaryTypographyProps={{ fontWeight: 600 }}>Light</ListItemText>
              {themeSetting === 'light' && <CheckIcon fontSize="small" sx={{ ml: 'auto', color: 'primary.main' }} />}
            </MenuItem>
            <MenuItem onClick={() => handleSelect('dark')} selected={themeSetting === 'dark'}>
              <NightsStayRoundedIcon sx={{ color: '#6366F1' }} />
              <ListItemText primaryTypographyProps={{ fontWeight: 600 }}>Dark</ListItemText>
              {themeSetting === 'dark' && <CheckIcon fontSize="small" sx={{ ml: 'auto', color: 'primary.main' }} />}
            </MenuItem>
            <MenuItem onClick={() => handleSelect('system')} selected={themeSetting === 'system'}>
              <ComputerRoundedIcon sx={{ color: 'text.secondary' }} />
              <ListItemText primaryTypographyProps={{ fontWeight: 600 }}>System</ListItemText>
              {themeSetting === 'system' && <CheckIcon fontSize="small" sx={{ ml: 'auto', color: 'primary.main' }} />}
            </MenuItem>
          </Menu>
        </Box>
        <Box sx={{ p: 3, pt: 1, flexGrow: 1 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
