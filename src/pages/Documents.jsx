// src/pages/Documents.jsx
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
  IconButton,
  Button,
  ListItemIcon,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import ShareIcon from "@mui/icons-material/Share";
import DescriptionIcon from "@mui/icons-material/Description";   // generic doc
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf"; // pdf
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile"; // docx
import TableChartIcon from "@mui/icons-material/TableChart";     // excel
import BrushIcon from "@mui/icons-material/Brush";               // design/figma
import GavelIcon from "@mui/icons-material/Gavel";               // compliance
import AddIcon from "@mui/icons-material/Add";

export default function Documents() {
  const [filter, setFilter] = useState("all");

  const documents = [
    {
      id: 1,
      title: "Project Proposal.pdf",
      type: "Proposal",
      sharedBy: "Anita Desai (Project Manager)",
      date: "2025-12-01",
    },
    {
      id: 2,
      title: "UI Wireframes.fig",
      type: "Design",
      sharedBy: "Priya Sharma (Designer)",
      date: "2025-12-05",
    },
    {
      id: 3,
      title: "API Contract.docx",
      type: "Technical",
      sharedBy: "Rahul Mehta (Developer)",
      date: "2025-12-07",
    },
    {
      id: 4,
      title: "Budget Report.xlsx",
      type: "Finance",
      sharedBy: "Suresh Patel (Finance Lead)",
      date: "2025-12-10",
    },
    {
      id: 5,
      title: "Accessibility Audit.pdf",
      type: "Compliance",
      sharedBy: "Harshal Kulkarni (UX Strategist)",
      date: "2025-12-12",
    },
  ];

  const filteredDocs =
    filter === "all"
      ? documents
      : documents.filter((doc) => doc.type === filter);

  // helper to pick icon based on type/extension
  const getIcon = (doc) => {
    if (doc.title.endsWith(".pdf")) return <PictureAsPdfIcon color="error" />;
    if (doc.title.endsWith(".docx")) return <InsertDriveFileIcon color="primary" />;
    if (doc.title.endsWith(".xlsx")) return <TableChartIcon color="success" />;
    if (doc.title.endsWith(".fig")) return <BrushIcon color="secondary" />;
    if (doc.type === "Compliance") return <GavelIcon color="warning" />;
    return <DescriptionIcon />;
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header row with title + Add Document button */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography variant="h5">Documents</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => alert("Add Document clicked")}
        >
          Add Document
        </Button>
      </Box>

      {/* Filter dropdown */}
      <FormControl sx={{ mb: 3, minWidth: 200 }}>
        <InputLabel>Filter by Type</InputLabel>
        <Select
          value={filter}
          label="Filter by Type"
          onChange={(e) => setFilter(e.target.value)}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="Proposal">Proposal</MenuItem>
          <MenuItem value="Design">Design</MenuItem>
          <MenuItem value="Technical">Technical</MenuItem>
          <MenuItem value="Finance">Finance</MenuItem>
          <MenuItem value="Compliance">Compliance</MenuItem>
        </Select>
      </FormControl>

      {/* Document list */}
      <Paper sx={{ p: 2 }}>
        <List>
          {filteredDocs.map((doc, index) => (
            <Box key={doc.id}>
              <ListItem
                secondaryAction={
                  <Box>
                    <IconButton
                      edge="end"
                      aria-label="view"
                      onClick={() => alert(`Viewing ${doc.title}`)}
                    >
                      <VisibilityIcon />
                    </IconButton>
                    <IconButton
                      edge="end"
                      aria-label="share"
                      onClick={() => alert(`Sharing ${doc.title}`)}
                    >
                      <ShareIcon />
                    </IconButton>
                    <IconButton
                      edge="end"
                      aria-label="download"
                      onClick={() => alert(`Downloading ${doc.title}`)}
                    >
                      <DownloadIcon />
                    </IconButton>
                  </Box>
                }
              >
                {/* Document type icon at extreme left */}
                <ListItemIcon>{getIcon(doc)}</ListItemIcon>

                <ListItemText
                  primary={doc.title}
                  secondary={
                    <>
                      <Typography
                        component="span"
                        variant="body2"
                        sx={{ color: "text.secondary" }}
                      >
                        Shared by {doc.sharedBy}
                      </Typography>
                      {" — "}
                      <Typography
                        component="span"
                        variant="caption"
                        sx={{ color: "text.disabled" }}
                      >
                        {doc.date}
                      </Typography>
                    </>
                  }
                />
              </ListItem>
              {index < filteredDocs.length - 1 && <Divider />}
            </Box>
          ))}
        </List>
      </Paper>
    </Box>
  );
}
