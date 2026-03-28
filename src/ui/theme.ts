'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiMenu: {
      defaultProps: {
        disableScrollLock: true,
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: false,
        disableGutters: true,
      },
      styleOverrides: {
        root: ({ theme }) => ({
          paddingLeft: '50px',
          paddingRight: '50px',
          width: '100%',
          [theme.breakpoints.down('md')]: {
            paddingLeft: '20px',
            paddingRight: '20px',
          }
        }),
      },
    },
  },
  typography: {
    fontFamily: ['Satoshi', 'Articulat CF', 'sans-serif'].join(','),
  },
  palette: {
    primary: {
      main: '#0d9488',
    },
    secondary: {
      main: '#f97316',
    },
  },
});

export default theme;
