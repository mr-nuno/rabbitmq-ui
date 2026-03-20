import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'sonner';
import { theme } from '@/theme';
import { router } from '@/router';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Toaster position="top-right" theme="dark" richColors />
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
);
