// src/layout/Sidebar.jsx
import { useMemo } from "react";
import {
  Drawer, Box, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Tooltip, Typography, Divider,
} from "@mui/material";
import { FiHome, FiFolder, FiCheckSquare, FiMessageCircle, FiFileText, FiCreditCard, FiSettings, FiHelpCircle, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";


const DRAWER_WIDTH = 264;
const DRAWER_MINI = 72;


export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation(); // ✅ React Router hook
  const items = useMemo(() => ([
    { key: "dashboard", label: "Dashboard", icon: FiHome },
    { key: "projects", label: "Projects", icon: FiFolder },
    { key: "my-task", label: "My Task", icon: FiCheckSquare },
    { key: "chats", label: "Chats", icon: FiMessageCircle },
    { key: "documents", label: "Documents", icon: FiFileText },
    { key: "receipts", label: "Receipts", icon: FiCreditCard },
    { key: "settings", label: "Settings", icon: FiSettings },
    { key: "help", label: "Help & Support", icon: FiHelpCircle },
  ]), []);

  return (
    <Drawer
      variant="permanent"
      open={!collapsed}
      PaperProps={{
        sx: {
          width: collapsed ? DRAWER_MINI : DRAWER_WIDTH,
          transition: "width 240ms ease",
          bgcolor: "background.paper",
        },
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
        {/* Brand + toggle */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, py: 2 }}>
          {!collapsed && (
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Mondays
            </Typography>
          )}
          <IconButton
            onClick={onToggle}
            aria-label="Toggle sidebar"
            size="small"
            sx={{ color: "text.primary" }}
          >
            {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
          </IconButton>
        </Box>
        <Divider />

        {/* Nav */}
<List sx={{ py: 1 }}>
  {items.map(({ key, label, icon: Icon }) => {
    const path = key === "dashboard" ? "/" : `/${key}`;

    const button = (
      <ListItemButton
        key={key}
        component={Link}
        to={path}
        sx={{
          mx: 1,
          mb: 1,
          borderRadius: 2,
          py: 1,
          px: collapsed ? 1 : 2,
          "&.Mui-selected": {
            bgcolor: "primary.main",
            color: "#fff",
            "& .MuiListItemIcon-root": { color: "#fff" },
          },
          "&:hover": { bgcolor: "rgba(138,99,246,0.14)" },
        }}
        selected={location.pathname === path}
      >
        <ListItemIcon sx={{ minWidth: 0, mr: collapsed ? 0 : 2, color: "text.primary" }}>
          <Icon size={22} />
        </ListItemIcon>
        {!collapsed && (
          <ListItemText
            primary={label}
            primaryTypographyProps={{ fontWeight: 600 }}
          />
        )}
      </ListItemButton>
    );

    return collapsed ? (
      <Tooltip key={key} title={label} placement="right">
        <Box>{button}</Box>
      </Tooltip>
    ) : (
      button
    );
  })}
</List>


        {/* Projects quick list */}
        <Box sx={{ mt: "auto", px: 2, py: 2 }}>
          {!collapsed && (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Typography variant="overline" sx={{ color: "text.secondary" }}>Projects</Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "primary.main" }} />
                <Typography>Event Planning</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "success.main" }} />
                <Typography>Breakfast Plan</Typography>
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </Drawer>
  );
}
