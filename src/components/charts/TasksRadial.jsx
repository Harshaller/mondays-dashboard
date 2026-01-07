// src/components/charts/TasksRadial.jsx
import ReactApexChart from "react-apexcharts";
import { useTheme, Paper, Box, Typography, Stack, Chip } from "@mui/material";

export default function TasksRadial() {
  const theme = useTheme();

  // Example values: percentages of each category
  const series = [50, 30, 20]; // In Progress, Completed, Yet to Start

  const options = {
    chart: {
      type: "radialBar",
      toolbar: { show: false },
      foreColor: theme.palette.text.secondary,
    },
    plotOptions: {
      radialBar: {
        hollow: { size: "40%" },
        track: {
          background:
            theme.palette.mode === "light"
              ? "rgba(0,0,0,0.06)" // ✅ darker track for light theme
              : "rgba(255,255,255,0.08)", // keep faint for dark theme
          strokeWidth: "100%",
        },
        dataLabels: {
          name: { show: true, fontSize: "14px", color: theme.palette.text.secondary },
          value: { fontSize: "18px", fontWeight: 600, color: theme.palette.text.primary },
          total: {
            show: true,
            label: "Total",
            color: theme.palette.text.primary,
            formatter: () => "20 Tasks", // adjust dynamically if needed
          },
        },
      },
    },
    labels: ["In Progress", "Completed", "Yet to Start"],
    colors: [
      theme.palette.secondary.main, // In Progress
      theme.palette.primary.main,   // Completed
      theme.palette.success.main,   // Yet to Start
    ],
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "horizontal",
        gradientToColors: [
          theme.palette.secondary.light,
          theme.palette.primary.light,
          theme.palette.success.light,
        ],
        stops: [0, 100],
      },
      opacity: theme.palette.mode === "light" ? 0.95 : 0.8, // ✅ stronger opacity in light mode
    },
    legend: { show: false },
  };

  return (
    <Paper sx={{ p: 3, height: "100%" }}>
      <Typography variant="h6">Incomplete Tasks</Typography>
      <Box sx={{ mt: 2 }}>
        <ReactApexChart options={options} series={series} type="radialBar" height={240} />
      </Box>

      {/* ✅ Compact chips that stay inside card */}
      <Stack
        direction="row"
        spacing={1}
        justifyContent="center"
        sx={{ mt: 2, flexWrap: "wrap", rowGap: 1 }}
      >
        <Chip
          size="small"
          label="In Progress: 100"
          sx={{ bgcolor: theme.palette.secondary.main, color: "#fff", fontSize: "0.75rem", px: 0.5 }}
        />
        <Chip
          size="small"
          label="Completed: 10"
          sx={{ bgcolor: theme.palette.primary.main, color: "#fff", fontSize: "0.75rem", px: 0.5 }}
        />
        <Chip
          size="small"
          label="Yet to Start: 10"
          sx={{ bgcolor: theme.palette.success.main, color: "#fff", fontSize: "0.75rem", px: 0.5 }}
        />
      </Stack>
    </Paper>
  );
}
