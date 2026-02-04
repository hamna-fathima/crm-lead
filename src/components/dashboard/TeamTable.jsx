import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Box,
} from "@mui/material";

const TeamTable = ({ rows }) => {
  return (
    <Paper sx={{ p: 3, borderRadius: 2 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Typography fontWeight={600}>
          Team Performance Tracking
        </Typography>
        <Button
          variant="outlined"
          sx={{ textTransform: "none" }}
        >
          Export CSV
        </Button>
      </Box>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Employee</TableCell>
            <TableCell align="center">Active Deals</TableCell>
            <TableCell align="center">Closed Deals</TableCell>
            <TableCell align="right">Revenue</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell>{row.name}</TableCell>
              <TableCell align="center">{row.active}</TableCell>
              <TableCell align="center">{row.closed}</TableCell>
              <TableCell align="right">
                ${row.revenue.toLocaleString()}{" "}
                <Box
                  component="span"
                  sx={{
                    ml: 1,
                    px: 1,
                    py: 0.3,
                    borderRadius: 1,
                    fontSize: 12,
                    backgroundColor:
                      row.trend.startsWith("+")
                        ? "#DCFCE7"
                        : "#FEE2E2",
                    color:
                      row.trend.startsWith("+")
                        ? "#16A34A"
                        : "#DC2626",
                  }}
                >
                  {row.trend}
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
};

export default TeamTable;
