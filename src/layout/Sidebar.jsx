import { Box, IconButton, Tooltip } from "@mui/material";
import { NavLink } from "react-router-dom";

import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";


const navButtonStyle = {
  width: 48,
  height: 48,
  borderRadius: "12px",
  color: "#9e9e9e",
  transition: "all 0.2s ease",

  "&.active": {
    backgroundColor: "rgba(91, 77, 219, 0.12)",
    color: "#5b4ddb",
  },

  "&:hover": {
    backgroundColor: "rgba(91, 77, 219, 0.08)",
  },
};


const Sidebar = () => {
  return (
    <Box
      sx={{
        width: "90px",
        height: "100vh",
        backgroundColor: "#ffffff",
        position: "fixed",
        top: "87px",
        left: 0,
        borderRight: "1px solid #eee",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "24px",
        gap: "20px",
      }}
    >
      <Tooltip title="Dashboard">
<IconButton component={NavLink} to="/dashboard" sx={navButtonStyle}>

          <DashboardOutlinedIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Leads">
<IconButton component={NavLink} to="/leads" sx={navButtonStyle}>

          <GroupOutlinedIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Companies">
<IconButton component={NavLink} to="/companies" sx={navButtonStyle}>

          <BusinessOutlinedIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Deals">
<IconButton component={NavLink} to="/deals" sx={navButtonStyle}>

          <AssignmentOutlinedIcon />
        </IconButton>
      </Tooltip>

      <Tooltip title="Tickets">
<IconButton component={NavLink} to="/tickets" sx={navButtonStyle}>

          <ConfirmationNumberOutlinedIcon />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default Sidebar;
