import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: { main: '#2563eb' },
    background: { default: '#f8fafc' },
  },
  typography: {
    fontFamily: 'Assistant, Arial, sans-serif',
  },
});