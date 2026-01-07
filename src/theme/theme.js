import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0f0f11",
      paper: "#151517",
    },
    text: {
      primary: "#fff",
      secondary: "#b8b8c2",
    },
    primary: { main: "#8A63F6" },   // purple
    secondary: { main: "#FF8C42" }, // orange
    success: { main: "#22C55E" },   // green
  },
  spacing: 8, // 8-point grid
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h6: { fontWeight: 600 },
    h4: { fontWeight: 700 },
  },
});

export default theme;
