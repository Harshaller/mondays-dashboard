// src/pages/Chats.jsx
import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Divider,
} from "@mui/material";

export default function Chats() {
  // Dummy chat messages
  const messages = [
    {
      id: 1,
      sender: "Priya Sharma",
      role: "Designer",
      text: "Hey team, I’ve updated the login screen mockups. Please review before tomorrow’s demo.",
      time: "09:15 AM",
    },
    {
      id: 2,
      sender: "Rahul Mehta",
      role: "Developer",
      text: "Thanks Priya! I’ll integrate those changes into the React components today.",
      time: "09:20 AM",
    },
    {
      id: 3,
      sender: "Anita Desai",
      role: "Project Manager",
      text: "Reminder: We need the dashboard prototype ready by Friday. How’s progress?",
      time: "09:45 AM",
    },
    {
      id: 4,
      sender: "Harshal Kulkarni",
      role: "UX Strategist",
      text: "I’ve refined the KPI row layout and sidebar toggle. Everything looks smooth now.",
      time: "10:00 AM",
    },
    {
      id: 5,
      sender: "Rahul Mehta",
      role: "Developer",
      text: "Perfect! I’ll push the updated build to GitHub so QA can start testing.",
      time: "10:10 AM",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Team Chats
      </Typography>
      <Paper sx={{ p: 2 }}>
        <List>
          {messages.map((msg, index) => (
            <Box key={msg.id}>
              <ListItem alignItems="flex-start">
                <Avatar sx={{ mr: 2 }}>
                  {msg.sender.charAt(0)}
                </Avatar>
                <ListItemText
                  primary={
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {msg.sender} <Typography variant="caption">({msg.role})</Typography>
                      </Typography>
                      <Typography variant="caption" sx={{ color: "text.secondary" }}>
                        {msg.time}
                      </Typography>
                    </Box>
                  }
                  secondary={msg.text}
                />
              </ListItem>
              {index < messages.length - 1 && <Divider sx={{ my: 1 }} />}
            </Box>
          ))}
        </List>
      </Paper>
    </Box>
  );
}
