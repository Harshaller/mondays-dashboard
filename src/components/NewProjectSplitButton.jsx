// src/components/NewProjectSplitButton.jsx
import { useState } from "react";
import {
  Button,
  ButtonGroup,
  Menu,
  MenuItem
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

export default function NewProjectSplitButton() {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = () => {
    console.log("New Project created");
  };

  const handleMenuClick = (action) => {
    console.log(`Selected: ${action}`);
    setAnchorEl(null);
  };

  return (
    <ButtonGroup
      variant="contained"
      sx={{
        borderRadius: 2,
        boxShadow: "none", // remove heavy shadow
      }}
    >
      {/* Main button */}
      <Button
        onClick={handleClick}
        color="primary"
        sx={{
          textTransform: "none",
          fontWeight: 500,
          px: 2.5,
          "&:hover": {
            backgroundColor: "primary.dark", // subtle hover
          },
        }}
      >
        + New Project
      </Button>

      {/* Dropdown toggle */}
      <Button
        size="small"
        onClick={(e) => setAnchorEl(e.currentTarget)}
        color="primary"
        sx={{
          "&:hover": {
            backgroundColor: "primary.dark",
          },
        }}
      >
        <ArrowDropDownIcon fontSize="small" />
      </Button>

      {/* Dropdown menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem onClick={() => handleMenuClick("Import Project")}>
          Import Project
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("Duplicate Project")}>
          Duplicate Project
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("Template Project")}>
          From Template
        </MenuItem>
      </Menu>
    </ButtonGroup>
  );
}
