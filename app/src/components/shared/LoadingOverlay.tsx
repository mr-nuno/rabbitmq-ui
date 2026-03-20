import { Box, CircularProgress } from '@mui/material';

export const LoadingOverlay = () => {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" py={6}>
      <CircularProgress />
    </Box>
  );
}
