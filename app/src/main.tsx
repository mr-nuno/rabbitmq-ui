import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline } from '@mui/material';
import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppThemeProvider, ThemeContext } from '@theme';
import { AuthProvider } from '@auth';
import { router } from '@router';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppThemeProvider>
      <AuthProvider>
        <CssBaseline />
        <ThemeContext.Consumer>
          {({ mode }) => <Toaster position="top-right" theme={mode} richColors />}
        </ThemeContext.Consumer>
        <RouterProvider router={router} />
      </AuthProvider>
    </AppThemeProvider>
  </StrictMode>,
);
