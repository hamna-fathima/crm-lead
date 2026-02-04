import {
  Box,
  Paper,
  Typography,
  MenuItem,
  Select,
} from "@mui/material";

const months = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec",
];

const MAX_VALUE = 10000; 

const SalesChart = ({ data, period, onPeriodChange }) => {
  if (!Array.isArray(data) || data.length === 0) {
    return (
      <Paper sx={{ p: 3, borderRadius: "16px" }}>
        <Typography>No sales data available</Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3, borderRadius: "16px" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography fontWeight={600}>Sales Reports</Typography>

        <Select
          size="small"
          value={period}
          onChange={(e) => onPeriodChange(e.target.value)}
          sx={{ minWidth: 120 }}
        >
          <MenuItem value="monthly">Monthly</MenuItem>
          <MenuItem value="yearly">Yearly</MenuItem>
        </Select>
      </Box>

      <Box sx={{ display: "flex", gap: 3 }}>
        <Box
          sx={{
            height: 240,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {["$10000", "$5000", "$1000", "$500", "$0"].map((label) => (
            <Typography key={label} variant="caption" color="text.secondary">
              {label}
            </Typography>
          ))}
        </Box>

        {/* Bars */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "flex-end",
            gap: "20px",
            height: 240,
          }}
        >
          {data.map((value, index) => {
            const heightPercent = Math.min(
              (value / MAX_VALUE) * 100,
              100
            );

            return (
              <Box
                key={index}
                sx={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    height: "200px",
                    width: "14px",
                    backgroundColor: "#ede9fe",
                    borderRadius: "8px",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      width: "100%",
                      height: `${heightPercent}%`,
                      background:
                        "linear-gradient(180deg, #7c6cff 0%, #5b4ddb 100%)",
                      borderRadius: "8px",
                    }}
                  />
                </Box>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  mt={1}
                >
                  {period === "monthly"
                    ? months[index]
                    : `202${index + 1}`}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Paper>
  );
};

export default SalesChart;
