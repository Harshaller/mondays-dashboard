import { IconButton, Tooltip } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

export default function ThemeToggle({ mode, setMode }) {
  return (
    <Tooltip title="Toggle theme">
      <IconButton
        onClick={() => setMode(mode === "dark" ? "light" : "dark")}
        color="inherit"
      >
        {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
}
