import { ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';

interface NavItemProps {
  to: string;
  label: string;
  icon: ReactNode;
}

export const NavItem = ({ to, label, icon }: NavItemProps) => {
  return (
    <NavLink to={to} style={{ textDecoration: 'none', color: 'inherit' }}>
      {({ isActive }) => (
        <ListItemButton selected={isActive}>
          <ListItemIcon sx={{ color: isActive ? 'primary.main' : 'inherit' }}>{icon}</ListItemIcon>
          <ListItemText primary={label} />
        </ListItemButton>
      )}
    </NavLink>
  );
}
