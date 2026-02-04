import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import TopNavbar from "./TopNavbar";

const DashboardLayout = ({ children }) => {
  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f7f8fc" }}>
      <TopNavbar />

      <Box sx={{ display: "flex" }}>
        <Sidebar />

        
<Box
  sx={{
    flex: 1,
    padding: "24px",
    marginTop: "87px",   
    marginLeft: "90px",  
  }}
>
  {children}
</Box>

      </Box>
    </Box>
  );
};

export default DashboardLayout;
