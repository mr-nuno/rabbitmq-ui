import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@mui/material';
import type { PaletteMode } from '@mui/material';
import { getTheme } from './theme';

export type ThemeSetting = 'light' | 'dark' | 'system';

interface ThemeContextType {
  mode: PaletteMode;
  themeSetting: ThemeSetting;
  setThemeSetting: (setting: ThemeSetting) => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  mode: 'dark',
  themeSetting: 'system',
  setThemeSetting: () => {},
});

export const useThemeContext = () => useContext(ThemeContext);

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const [themeSetting, _setThemeSetting] = useState<ThemeSetting>('system');
  const [systemMode, setSystemMode] = useState<PaletteMode>('dark');

  useEffect(() => {
    const saved = localStorage.getItem('app-theme-setting') as ThemeSetting;
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      _setThemeSetting(saved);
    }
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemMode(mediaQuery.matches ? 'dark' : 'light');
    
    const handler = (e: MediaQueryListEvent) => setSystemMode(e.matches ? 'dark' : 'light');
    
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    } else {
      mediaQuery.addListener(handler);
      return () => mediaQuery.removeListener(handler);
    }
  }, []);

  const setThemeSetting = (setting: ThemeSetting) => {
    _setThemeSetting(setting);
    localStorage.setItem('app-theme-setting', setting);
  };

  const mode = themeSetting === 'system' ? systemMode : themeSetting;
  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeContext.Provider value={{ mode, themeSetting, setThemeSetting }}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}
