import { createTheme } from '@mui/material/styles';

// A custom theme for this app
const theme = createTheme({
  palette: {
    primary: {
      main: '#6750A4',
    },
    secondary: {
      main: '#49454F',
    },
    text: {
      primary: '#616161',
      secondary: 'rgba(0, 0, 0, 0.6)',
    },
    background: {
      default: '#FBFBFB',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
  },
});

export default theme;
