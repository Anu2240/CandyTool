
'use client';

import MuiThemeProvider from '@/components/providers/MuiThemeProvider';
import React from 'react';


export default function RootProviders({ children }: { children: React.ReactNode }) {
  return (
    <MuiThemeProvider>
      {children}
    </MuiThemeProvider>
  );
}