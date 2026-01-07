// src/pages/Settings.jsx
import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Divider,
  FormGroup,
  FormControlLabel,
  Switch,
  Button,
} from "@mui/material";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [autoUpdates, setAutoUpdates] = useState(true);
  const [shareData, setShareData] = useState(false);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Settings
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Account
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <FormGroup>
          <FormControlLabel
            control={
              <Switch
                checked={autoUpdates}
                onChange={(e) => setAutoUpdates(e.target.checked)}
              />
            }
            label="Enable automatic updates"
          />
        </FormGroup>
        <Button variant="outlined" sx={{ mt: 2 }}>
          Change Password
        </Button>
      </Paper>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Preferences
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <FormGroup>
          <FormControlLabel
            control={
              <Switch
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
              />
            }
            label="Dark Mode"
          />
        </FormGroup>
      </Paper>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Notifications
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <FormGroup>
          <FormControlLabel
            control={
              <Switch
                checked={emailNotif}
                onChange={(e) => setEmailNotif(e.target.checked)}
              />
            }
            label="Email Notifications"
          />
          <FormControlLabel
            control={
              <Switch
                checked={smsNotif}
                onChange={(e) => setSmsNotif(e.target.checked)}
              />
            }
            label="SMS Notifications"
          />
        </FormGroup>
      </Paper>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Privacy
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <FormGroup>
          <FormControlLabel
            control={
              <Switch
                checked={shareData}
                onChange={(e) => setShareData(e.target.checked)}
              />
            }
            label="Allow data sharing for analytics"
          />
        </FormGroup>
      </Paper>
    </Box>
  );
}
