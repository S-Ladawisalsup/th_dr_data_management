import { createTheme } from '@mui/material/styles';

// ธีมหลักสีเขียว Teal + ฟอนต์ Kanit
// ใช้ MUI สำหรับ Select / Menu / Input เพื่อให้ iOS Safari แสดงฟอนต์ Kanit ได้
// (native <select> บน iOS จะใช้ฟอนต์ระบบเสมอ)
const FONT = '"Kanit", "Helvetica Neue", Arial, sans-serif';

const theme = createTheme({
  palette: {
    primary: { main: '#00897b', dark: '#00695c', light: '#4db6ac', contrastText: '#fff' },
    secondary: { main: '#26a69a', contrastText: '#fff' },
    background: { default: '#ecf0f5' },
  },
  typography: {
    fontFamily: FONT,
    button: { textTransform: 'none', fontWeight: 400 },
  },
  shape: { borderRadius: 3 },
  components: {
    MuiCssBaseline: { styleOverrides: { body: { fontFamily: FONT } } },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiTextField: { defaultProps: { size: 'small', fullWidth: true } },
    MuiFormControl: { defaultProps: { size: 'small', fullWidth: true } },
    MuiMenuItem: { styleOverrides: { root: { fontFamily: FONT } } },
    MuiInputBase: { styleOverrides: { root: { fontFamily: FONT }, input: { fontFamily: FONT } } },
  },
});

export default theme;
