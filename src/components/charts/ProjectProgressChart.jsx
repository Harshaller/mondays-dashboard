// src/components/charts/ProjectProgressChart.jsx
import ReactApexChart from "react-apexcharts";
import { useTheme, Paper, Box, Typography, Select, MenuItem } from "@mui/material";
import { useState } from "react";

export default function ProjectProgressChart() {
  const theme = useTheme();
  const [filter, setFilter] = useState("month");

  // Example datasets
  const dataSets = {
    week: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      series: [
        { name: "Completed", data: [2, 3, 4, 5, 6] },
        { name: "Planned", data: [3, 4, 5, 6, 7] },
      ],
    },
    month: {
      categories: ["Week 1", "Week 2", "Week 3", "Week 4"],
      series: [
        { name: "Completed", data: [10, 15, 20, 25] },
        { name: "Planned", data: [12, 18, 22, 28] },
      ],
    },
    quarter: {
      categories: ["Jan", "Feb", "Mar"],
      series: [
        { name: "Completed", data: [30, 45, 60] },
        { name: "Planned", data: [35, 50, 70] },
      ],
    },
  };

  const currentData = dataSets[filter];

  const options = {
    chart: {
      type: "area",
      toolbar: { show: false },
      foreColor: theme.palette.text.secondary,
    },
    stroke: {
      curve: "smooth",
      width: 3,
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: currentData.categories,
      labels: { style: { colors: theme.palette.text.secondary } },
    },
    yaxis: {
      labels: { style: { colors: theme.palette.text.secondary } },
    },
    colors: [theme.palette.primary.main, theme.palette.success.main],
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.1,
        stops: [0, 100],
      },
    },
    tooltip: {
      theme: "dark",
    },
    legend: {
      position: "top",
      labels: { colors: theme.palette.text.secondary },
    },
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h6">Project Progress</Typography>
        <Select
          size="small"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <MenuItem value="week">This Week</MenuItem>
          <MenuItem value="month">This Month</MenuItem>
          <MenuItem value="quarter">This Quarter</MenuItem>
        </Select>
      </Box>

      <Box sx={{ mt: 2 }}>
        <ReactApexChart
          options={options}
          series={currentData.series}
          type="area"
          height={280}
        />
      </Box>
    </Paper>
  );
}
