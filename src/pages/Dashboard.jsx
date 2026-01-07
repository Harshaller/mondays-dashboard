// src/pages/Dashboard.jsx
import { Box } from "@mui/material";
import TasksRadial from "../components/charts/TasksRadial";
import WeeklyHoursBar from "../components/charts/WeeklyHoursBar";
import ProjectProgressChart from "../components/charts/ProjectProgressChart";
import ProjectsTable from "../components/ProjectsTable";
import KpiCard from "../components/KpiCard";

export default function Dashboard() {
  return (

    
    <Box sx={{ p: 3 }}>
      {/* Top row: 3 equal cards using flex */}
      <Box
        sx={{
          display: "flex",
          gap: 3,
          flexWrap: "wrap",
        }}
      >
       {/* ✅ KPI row with flex */}
<Box
  sx={{
    display: "flex",
    gap: 3,
    flexWrap: "nowrap",   // ✅ keep them in one row
    mb: 0,
    width: "100%",        // ✅ span full width of dashboard content
  }}
>
  <Box sx={{ flex: 1 }}>
    <KpiCard label="Time Saved" value="12 hrs" />
  </Box>
  <Box sx={{ flex: 1 }}>
    <KpiCard label="Projects Completed" value="24" />
  </Box>
  <Box sx={{ flex: 1 }}>
    <KpiCard label="Projects In-progress" value="7" />
  </Box>
</Box>

        <Box sx={{ flex: 1, minWidth: 300 }}>
          <TasksRadial />
        </Box>
        <Box sx={{ flex: 1, minWidth: 300 }}>
          <WeeklyHoursBar />
        </Box>
        <Box sx={{ flex: 1, minWidth: 300 }}>
          <ProjectProgressChart />
        </Box>
      </Box>

      {/* Second row: Projects Table full width */}
      <Box sx={{ mt: 3 }}>
        <ProjectsTable />
      </Box>
    </Box>
  );
}
