import { Box, CircularProgress } from '@mui/material';

export function LoadingOverlay() {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" py={6}>
      <CircularProgress />
    </Box>
  );
}
