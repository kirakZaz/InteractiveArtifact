import { createTheme } from '@mui/material/styles';

const sharedTypography = {
  fontFamily: '"Plus Jakarta Sans", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  h1: { fontWeight: 700, fontSize: '2.75rem', lineHeight: 1.2 },
  h2: { fontWeight: 700, fontSize: '2.25rem', lineHeight: 1.3 },
  h3: { fontWeight: 600, fontSize: '1.75rem', lineHeight: 1.35 },
  h4: { fontWeight: 600, fontSize: '1.375rem', lineHeight: 1.4 },
  h5: { fontWeight: 600, fontSize: '1.15rem', lineHeight: 1.5 },
  h6: { fontWeight: 600, fontSize: '1rem', lineHeight: 1.5 },
  body1: { fontSize: '1.1rem', lineHeight: 1.7 },
  body2: { fontSize: '0.95rem', lineHeight: 1.7 },
};

export const corporateTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2E5BFF' },
    secondary: { main: '#8C54FF' },
    success: { main: '#00C48C' },
    warning: { main: '#FFB547' },
    error: { main: '#FF4757' },
    background: {
      default: '#FAFAFA',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A1A2E',
      secondary: '#6B7280',
    },
  },
  typography: sharedTypography,
  shape: { borderRadius: 12 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none' as const,
          fontWeight: 600,
          padding: '10px 24px',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 4px rgba(0, 0, 0, 0.06)',
        },
      },
    },
  },
});

export const unredactedTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#FF4757' },
    secondary: { main: '#FFB547' },
    success: { main: '#00C48C' },
    warning: { main: '#FFB547' },
    error: { main: '#FF4757' },
    background: {
      default: '#0E0E11',
      paper: '#1A1A24',
    },
    text: {
      primary: '#E8E8EC',
      secondary: '#9CA3AF',
    },
  },
  typography: {
    ...sharedTypography,
    fontFamily: '"JetBrains Mono", "Fira Code", "Courier New", monospace',
    body1: { fontSize: '1.05rem', lineHeight: 1.8, fontFamily: '"JetBrains Mono", "Courier New", monospace' },
    body2: { fontSize: '0.95rem', lineHeight: 1.8, fontFamily: '"JetBrains Mono", "Courier New", monospace' },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          border: '1px solid #2A2A36',
          boxShadow: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          textTransform: 'none' as const,
          fontWeight: 600,
        },
      },
    },
  },
});
