// src/App.jsx
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import AppLayout from "./layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import MyTasks from "./pages/MyTasks";
import Chats from "./pages/chats";
import Projects from "./pages/Projects";
import Documents from "./pages/Documents";
import Receipts from "./pages/Receipts";
import Settings from "./pages/Settings";
import Help from "./pages/Help";

import darkTheme from "./theme/theme";
import lightTheme from "./theme/lightTheme";

export default function App() {
  // ✅ Theme state lives here
  const [mode, setMode] = useState("dark");
  const currentTheme = mode === "dark" ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={currentTheme}>
      <CssBaseline />
      <Router>
        {/* ✅ Pass mode and setMode into AppLayout */}
        <AppLayout mode={mode} setMode={setMode}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/my-task" element={<MyTasks />} />
            <Route path="/chats" element={<Chats />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/receipts" element={<Receipts />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </AppLayout>
      </Router>
    </ThemeProvider>
  );
}
