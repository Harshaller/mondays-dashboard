// src/components/KpiCard.jsx
import { Paper, Box, Typography } from "@mui/material";

export default function KpiCard({ label, value }) {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="body2" sx={{ color: "text.secondary" }}>{label}</Typography>
      <Box sx={{ mt: 1 }}>
        <Typography variant="h4">{value}</Typography>
      </Box>
    </Paper>
  );
}
