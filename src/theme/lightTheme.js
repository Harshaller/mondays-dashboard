// src/theme/lightTheme.js
import { createTheme } from "@mui/material/styles";

const palette = {
  mode: "light",
  background: {
    default: "#F9FAFB",        // page background
    paper: "#FFFFFF",          // card/panel
  },
  text: {
    primary: "#1F2937",
    secondary: "#4B5563",
  },
  primary: { main: "#8A63F6" }, // purple
  secondary: { main: "#FF8C42" }, // orange
  success: { main: "#22C55E" },
  warning: { main: "#F59E0B" },
  divider: "rgba(0,0,0,0.12)",
};

const lightTheme = createTheme({
  palette,
  spacing: 8,
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: "'Inter', system-ui, -apple-system, Segoe UI, Roboto, Arial",
    h4: { fontWeight: 700, letterSpacing: 0.2 },
    h6: { fontWeight: 600 },
    body1: { lineHeight: 1.6 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none", border: "1px solid rgba(0,0,0,0.06)" },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, padding: "8px 16px" },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { borderRight: "1px solid rgba(0,0,0,0.06)" },
      },
    },
  },

  // ✅ Add chart colors here
  chart: {
    colors: [
      "#8A63F6", // purple (primary)
      "#FF8C42", // orange (secondary)
      "#22C55E", // green (success)
      "#F59E0B", // amber (warning)
      "#EF4444", // red (extra strong contrast)
      "#0EA5E9", // cyan/blue
    ],
  },
  
});

export default lightTheme;
