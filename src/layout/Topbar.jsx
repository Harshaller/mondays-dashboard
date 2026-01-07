// src/layout/Topbar.jsx
import { useMemo } from "react";
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Avatar,
  Typography,
  Tooltip,
  Badge,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { FiSearch } from "react-icons/fi";
import ThemeToggle from "../components/ThemeToggle";
import NewProjectSplitButton from "../components/NewProjectSplitButton";

export default function Topbar({ mode, setMode, userName = "John" }) {
  const { greeting, dateStr } = useMemo(() => {
    const now = new Date();
    const hours = now.getHours();
    const greeting =
      hours < 12 ? "Good Morning" : hours < 17 ? "Good Afternoon" : "Good Evening";
    const dateStr = now.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    return { greeting, dateStr };
  }, []);

  return (
    <Box
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        bgcolor: "background.default",
        px: 3,
        py: 2,
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      {/* First row: search + actions */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <TextField
          placeholder="Search or type a command"
          size="small"
          sx={{ minWidth: 360 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FiSearch />
              </InputAdornment>
            ),
          }}
        />

        <Box sx={{ flexGrow: 1 }} />

        <NewProjectSplitButton />

        <Tooltip title="Alerts">
          <IconButton color="inherit">
            <Badge badgeContent={3} color="secondary">
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        <Avatar alt={userName} src="/john.png" sx={{ width: 32, height: 32 }} />

        <ThemeToggle mode={mode} setMode={setMode} />
      </Box>

      {/* Second row: greeting + date BELOW search/actions */}
      <Box sx={{ mt: 2 }}>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {dateStr}
        </Typography>
        <Typography variant="h6">
          {greeting}! {userName}
        </Typography>
      </Box>
    </Box>
  );
}
