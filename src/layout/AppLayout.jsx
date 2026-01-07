// src/layout/AppLayout.jsx
import { useState } from "react";
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppLayout({ children, mode, setMode }) {
  const [collapsed, setCollapsed] = useState(false);

  // Define sidebar widths
  const expandedWidth = 240;
  const collapsedWidth = 80;

  // Add extra spacing when expanded
  const sidebarWidth = collapsed ? collapsedWidth : expandedWidth;
  const extraSpacing = collapsed ? 0 : 24; // 24px gap when expanded

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />

      {/* Main content */}
      <Box
        sx={{
          flexGrow: 1,
          ml: `${sidebarWidth + extraSpacing}px`, // margin-left = sidebar width + gap
          transition: "margin-left 0.3s ease",
        }}
      >
        {/* ✅ Pass mode and setMode into Topbar */}
        <Topbar mode={mode} setMode={setMode} />

        <Box sx={{ p: 3 }}>{children}</Box>
      </Box>
    </Box>
  );
}
