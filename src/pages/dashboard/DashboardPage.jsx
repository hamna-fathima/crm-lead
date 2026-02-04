import { useState } from "react";
import { Box, Typography } from "@mui/material";
import DashboardLayout from "../../layout/DashboardLayout";
import { initialDashboardData } from "../../data/dashboardData";
import StatsGrid from "../../components/dashboard/StatsGrid";
import ConversionCard from "../../components/dashboard/ConversionCard";
import SalesChart from "../../components/dashboard/SalesChart";
import TeamTable from "../../components/dashboard/TeamTable";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

const DashboardPage = () => {
  const [dashboardData] = useState(initialDashboardData);
  const [period, setPeriod] = useState("monthly");

  // Get current user from localStorage
  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
  const userName = currentUser.firstName || "User";

  // Format current date
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <DashboardLayout>
      <Box
        sx={{
          maxWidth: "1277px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        {/* Welcome Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography
              variant="h4"
              fontWeight={600}
              sx={{ color: "#1e293b", mb: 0.5 }}
            >
              Welcome back, {userName}! 👋
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Here's what's happening with your CRM today
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              backgroundColor: "#fff",
              padding: "10px 16px",
              borderRadius: "12px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.04)",
            }}
          >
            <CalendarTodayIcon
              sx={{ fontSize: 18, color: "#5b4ddb" }}
            />
            <Typography
              variant="body2"
              sx={{ color: "#64748b", fontWeight: 500 }}
            >
              {formattedDate}
            </Typography>
          </Box>
        </Box>

        {/* Stats Grid */}
        <StatsGrid stats={dashboardData.stats} />

        {/* Conversion & Sales Chart */}
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 3 }}>
          <ConversionCard data={dashboardData.conversion} />

          <SalesChart
            data={dashboardData.sales[period]}
            period={period}
            onPeriodChange={setPeriod}
          />
        </Box>

        {/* Team Table */}
        <TeamTable rows={dashboardData.team} />
      </Box>
    </DashboardLayout>
  );
};

export default DashboardPage;
