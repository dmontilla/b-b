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
          paddingTop: '40px',
          paddingBottom: '40px',
          paddingLeft: '50px',
          paddingRight: '50px',
          width: '100%',
          [theme.breakpoints.down('md')]: {
            paddingLeft: '20px',
            paddingRight: '20px',
            paddingTop: '30px',
            paddingBottom: '30px',
          }
        }),
      },
    },
  },
  typography: {
    fontFamily: [
      'Articulat CF',
    ].join(','),
  },
  palette: {
    primary: {
      main: '#012857',
    },
    secondary: {
      main: '#B1DDCC',
    },
  },
});

export default theme;