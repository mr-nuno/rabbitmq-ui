import { Chip } from '@mui/material';

interface StatusChipProps {
  status: string;
}

export const StatusChip = ({ status }: StatusChipProps) => {
  const color = status === 'running' ? 'success' : status === 'idle' ? 'warning' : 'default';
  return <Chip label={status} color={color} size="small" />;
}
