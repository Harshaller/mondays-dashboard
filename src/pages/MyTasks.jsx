// src/pages/MyTasks.jsx
import { Box, Paper, Typography, List, ListItem, ListItemText } from "@mui/material";

export default function MyTasks() {
  // Dummy task data
  const tasks = [
    { id: 1, title: "Design login screen", status: "In Progress" },
    { id: 2, title: "Fix sidebar animation", status: "Completed" },
    { id: 3, title: "Prepare dashboard demo", status: "Yet to Start" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        My Tasks
      </Typography>
      <Paper sx={{ p: 2 }}>
        <List>
          {tasks.map((task) => (
            <ListItem key={task.id} divider>
              <ListItemText
                primary={task.title}
                secondary={`Status: ${task.status}`}
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
}
