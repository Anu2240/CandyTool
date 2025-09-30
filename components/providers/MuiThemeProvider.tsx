
'use client';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '@/styles/theme'; 
import React from 'react';

interface MuiThemeProviderProps {
  children: React.ReactNode;

}


export default function MuiThemeProvider({ children }: MuiThemeProviderProps) {
  // MUI ThemeProvider
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}