// src/components/ProjectsTable.jsx
import { Paper, Box, Typography, Table, TableHead, TableRow, TableCell, TableBody, Chip, AvatarGroup, Avatar, Button } from "@mui/material";

export default function ProjectsTable() {
  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h6">My Projects</Typography>
        <Button variant="text">See All</Button>
      </Box>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Task Name</TableCell>
            <TableCell>Assign</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Help DStudio get more customers</TableCell>
            <TableCell>
              <AvatarGroup max={2}>
                <Avatar alt="Ajeet Cyrus" src="/ajeet.png" />
              </AvatarGroup>
            </TableCell>
            <TableCell><Chip label="In Progress" color="success" variant="outlined" /></TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Schedule me an appointment with my en...</TableCell>
            <TableCell>
              <AvatarGroup max={2}>
                <Avatar alt="Ajeet Cyrus" src="/ajeet.png" />
              </AvatarGroup>
            </TableCell>
            <TableCell><Chip label="Pending" color="primary" variant="outlined" /></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Paper>
  );
}
