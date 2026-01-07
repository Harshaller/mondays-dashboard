// src/components/charts/WeeklyHoursBar.jsx
import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import {
  useTheme,
  Paper,
  Box,
  Typography,
  Select,
  MenuItem,
} from "@mui/material";

export default function WeeklyHoursBar() {
  const theme = useTheme();
  const [filter, setFilter] = useState("week");

  // Example data sets for different filters
  const dataSets = {
    week: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      series: [{ name: "Hours", data: [8, 7, 6, 9, 5, 4, 7] }],
      total: 24.9,
    },
    month: {
      categories: ["Week 1", "Week 2", "Week 3", "Week 4"],
      series: [{ name: "Hours", data: [40, 35, 42, 38] }],
      total: 155,
    },
    quarter: {
      categories: ["Jan", "Feb", "Mar"],
      series: [{ name: "Hours", data: [160, 150, 170] }],
      total: 480,
    },
    year: {
      categories: ["Q1", "Q2", "Q3", "Q4"],
      series: [{ name: "Hours", data: [480, 460, 500, 470] }],
      total: 1910,
    },
  };

  const currentData = dataSets[filter];

  const options = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      foreColor: theme.palette.text.secondary,
    },
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: "45%",
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: currentData.categories,
      labels: { style: { colors: theme.palette.text.secondary } },
    },
    yaxis: {
      labels: { style: { colors: theme.palette.text.secondary } },
    },
    colors: [theme.palette.primary.main],
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        gradientToColors: [theme.palette.secondary.main],
        stops: [0, 100],
      },
    },
    grid: { borderColor: theme.palette.divider },
    tooltip: {
      theme: "dark", // ✅ dark popover background
      style: { fontSize: "13px", color: "#fff" }, // ✅ readable text
    },
  };

  return (
    <Paper sx={{ p: 3 }}>
      {/* Header with title and filter */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box>
          <Typography variant="h6">Weekly Hours</Typography>
          {/* ✅ Emphasized Total Hours just below title */}
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: theme.palette.primary.main }}>
            Total Hours: {currentData.total}
          </Typography>
        </Box>
        <Select
          size="small"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <MenuItem value="week">This Week</MenuItem>
          <MenuItem value="month">This Month</MenuItem>
          <MenuItem value="quarter">This Quarter</MenuItem>
          <MenuItem value="year">This Year</MenuItem>
        </Select>
      </Box>

      {/* Chart */}
      <Box sx={{ mt: 2 }}>
        <ReactApexChart
          options={options}
          series={currentData.series}
          type="bar"
          height={280}
        />
      </Box>
    </Paper>
  );
}
