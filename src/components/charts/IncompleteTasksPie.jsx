// src/components/IncompleteTasksPie.jsx
import Chart from "react-apexcharts";

export default function IncompleteTasksPie() {
  const options = {
    chart: {
      type: "pie",
    },
    labels: ["Overdue", "Due Today", "Upcoming"],
    colors: ["#e53935", "#fb8c00", "#43a047"], // distinct red, orange, green
    legend: {
      position: "bottom",
      labels: {
        colors: "#666",
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: "14px",
        fontWeight: "bold",
      },
      dropShadow: {
        enabled: false,
      },
    },
    stroke: {
      show: true,
      width: 2,
      colors: "#fff", // white borders between segments
    },
  };

  const series = [12, 7, 21]; // example data

  return <Chart options={options} series={series} type="pie" height={300} />;
}
