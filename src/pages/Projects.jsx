// src/pages/Projects.jsx
import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Chip,
} from "@mui/material";

export default function Projects() {
  const [category, setCategory] = useState("all");

  const projects = [
    {
      id: 1,
      name: "Dashboard Redesign",
      category: "Design",
      completion: "2026-01-15",
      priority: "High",
      status: "In Progress",
    },
    {
      id: 2,
      name: "API Integration",
      category: "Development",
      completion: "2026-02-01",
      priority: "Medium",
      status: "Yet to Start",
    },
    {
      id: 3,
      name: "Marketing Campaign",
      category: "Marketing",
      completion: "2026-01-20",
      priority: "High",
      status: "In Progress",
    },
    {
      id: 4,
      name: "Accessibility Audit",
      category: "Design",
      completion: "2026-01-10",
      priority: "Low",
      status: "Completed",
    },
  ];

  const filteredProjects =
    category === "all"
      ? projects
      : projects.filter((p) => p.category === category);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Projects
      </Typography>

      {/* Dropdown filter */}
      <FormControl sx={{ mb: 3, minWidth: 200 }}>
        <InputLabel>Category</InputLabel>
        <Select
          value={category}
          label="Category"
          onChange={(e) => setCategory(e.target.value)}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="Design">Design</MenuItem>
          <MenuItem value="Development">Development</MenuItem>
          <MenuItem value="Marketing">Marketing</MenuItem>
        </Select>
      </FormControl>

      {/* Projects grid */}
      <Grid container spacing={2}>
        {filteredProjects.map((project) => (
          <Grid item xs={12} md={6} key={project.id}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" sx={{ mb: 1 }}>
                {project.name}
              </Typography>
              <Typography variant="body2" sx={{ mb: 1, color: "text.secondary" }}>
                Category: {project.category}
              </Typography>
              <Typography variant="body2">
                Expected Completion: {project.completion}
              </Typography>
              <Typography variant="body2">Priority: {project.priority}</Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>
                Status: {project.status}
              </Typography>
              <Chip
                label={project.status}
                color={
                  project.status === "Completed"
                    ? "success"
                    : project.status === "In Progress"
                    ? "primary"
                    : "warning"
                }
              />
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
