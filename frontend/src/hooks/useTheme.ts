import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { themeConfig } from '../config';

interface ThemeContextValue {
  readonly accentColor: string;
  readonly setAccentColor: (value: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }): JSX.Element {
  const [accentColor, setAccentColor] = useState(themeConfig.primary);

  useEffect(() => {
    document.documentElement.style.setProperty('--color-primary', accentColor);
  }, [accentColor]);

  return (
    <ThemeContext.Provider value={{ accentColor, setAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) {
    throw new Error('useTheme must be used within ThemeProvider');
  }

  return value;
}

