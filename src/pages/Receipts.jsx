// src/pages/Receipts.jsx
import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
} from "@mui/material";

export default function Receipts() {
  const [filter, setFilter] = useState("all");

  const receipts = [
    {
      id: 1,
      title: "Flight to Bangalore",
      type: "Travel",
      submittedBy: "Anita Desai (Project Manager)",
      date: "2025-12-02",
      amount: "₹8,500",
      status: "Approved",
    },
    {
      id: 2,
      title: "Team Lunch",
      type: "Meals",
      submittedBy: "Priya Sharma (Designer)",
      date: "2025-12-05",
      amount: "₹2,300",
      status: "Pending",
    },
    {
      id: 3,
      title: "Laptop Charger",
      type: "Office Supplies",
      submittedBy: "Rahul Mehta (Developer)",
      date: "2025-12-07",
      amount: "₹1,200",
      status: "Approved",
    },
    {
      id: 4,
      title: "Taxi to Client Meeting",
      type: "Travel",
      submittedBy: "Harshal Kulkarni (UX Strategist)",
      date: "2025-12-10",
      amount: "₹650",
      status: "Rejected",
    },
    {
      id: 5,
      title: "Conference Registration",
      type: "Training",
      submittedBy: "Suresh Patel (Finance Lead)",
      date: "2025-12-12",
      amount: "₹15,000",
      status: "Approved",
    },
  ];

  const filteredReceipts =
    filter === "all"
      ? receipts
      : receipts.filter((r) => r.type === filter);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Receipts
      </Typography>

      {/* Filter dropdown */}
      <FormControl sx={{ mb: 3, minWidth: 200 }}>
        <InputLabel>Filter by Type</InputLabel>
        <Select
          value={filter}
          label="Filter by Type"
          onChange={(e) => setFilter(e.target.value)}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="Travel">Travel</MenuItem>
          <MenuItem value="Meals">Meals</MenuItem>
          <MenuItem value="Office Supplies">Office Supplies</MenuItem>
          <MenuItem value="Training">Training</MenuItem>
        </Select>
      </FormControl>

      {/* Receipts list */}
      <Paper sx={{ p: 2 }}>
        <List>
          {filteredReceipts.map((receipt, index) => (
            <Box key={receipt.id}>
              <ListItem>
                <ListItemText
                  primary={`${receipt.title} — ${receipt.amount}`}
                  secondary={
                    <>
                      <Typography
                        component="span"
                        variant="body2"
                        sx={{ color: "text.secondary" }}
                      >
                        Submitted by {receipt.submittedBy}
                      </Typography>
                      {" — "}
                      <Typography
                        component="span"
                        variant="caption"
                        sx={{ color: "text.disabled" }}
                      >
                        {receipt.date}
                      </Typography>
                    </>
                  }
                />
                <Chip
                  label={receipt.status}
                  color={
                    receipt.status === "Approved"
                      ? "success"
                      : receipt.status === "Pending"
                      ? "warning"
                      : "error"
                  }
                />
              </ListItem>
              {index < filteredReceipts.length - 1 && <Divider />}
            </Box>
          ))}
        </List>
      </Paper>
    </Box>
  );
}
