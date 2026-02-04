import React, { useMemo, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
    Box,
    Stack,
    Typography,
    TextField,
    MenuItem,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Button,
    Pagination,
    InputAdornment,
    Checkbox,
    IconButton,
    Chip,
    Tooltip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Sidebar from "../../layout/Sidebar";
import TopNavbar from "../../layout/TopNavbar";
import CreateLead from "./CreateLead";
import { useNavigate } from "react-router-dom";
import { useLeads } from "../../context/LeadsContext";

/* ================= THEME ================= */
const PRIMARY = "#5B4DDB";
const BG = "#f8f9fc";

export default function LeadsPage() {
    const navigate = useNavigate();
    const { leads, addLead, updateLead, deleteLead, STATUS_COLORS } = useLeads();

    // Local UI State
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const rowsPerPage = 7;

    // Filter states
    const [filters, setFilters] = useState({
        status: "",
        created: "",
    });

    // Create/Edit Drawer
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [editData, setEditData] = useState(null);

    // Selection
    const [selected, setSelected] = useState([]);

    /* ================= FILTERING ================= */
    const filteredRows = useMemo(() => {
        const q = search.toLowerCase();
        return leads.filter((r) => {
            return (
                (!q ||
                    r.name.toLowerCase().includes(q) ||
                    r.email.toLowerCase().includes(q) ||
                    r.phone.includes(q)) &&
                (!filters.status || r.status === filters.status) &&
                (!filters.created || r.created.includes(filters.created))
            );
        });
    }, [leads, search, filters]);

    const pageCount = Math.ceil(filteredRows.length / rowsPerPage);
    const pageRows = filteredRows.slice(
        (page - 1) * rowsPerPage,
        page * rowsPerPage
    );

    /* ================= HANDLERS ================= */
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelected(pageRows.map((r) => r.id));
        } else {
            setSelected([]);
        }
    };

    const handleSelect = (id) => {
        if (selected.includes(id)) {
            setSelected(selected.filter((s) => s !== id));
        } else {
            setSelected([...selected, id]);
        }
    };

    const handleDelete = (id, e) => {
        e.stopPropagation();
        if (window.confirm("Are you sure you want to delete this lead?")) {
            deleteLead(id);
        }
    };

    const handleEdit = (lead, e) => {
        e.stopPropagation();
        setEditData({
            firstName: lead.firstName || lead.name.split(" ")[0],
            lastName: lead.lastName || lead.name.split(" ").slice(1).join(" "),
            email: lead.email,
            phone: lead.phone,
            title: lead.title,
            owner: lead.owner,
            status: lead.status,
            id: lead.id,
        });
        setDrawerOpen(true);
    };

    const handleSave = (formData) => {
        if (editData) {
            // Update
            updateLead(editData.id, {
                ...formData,
                name: `${formData.firstName} ${formData.lastName}`
            });
        } else {
            // Create
            addLead({
                ...formData,
                name: `${formData.firstName} ${formData.lastName}`
            });
        }
        setDrawerOpen(false);
        setEditData(null);
    };

    const handleRowClick = (id) => {
        navigate(`/leads/${id}`);
    };

    const handleExport = () => {
        const doc = new jsPDF();

        const tableColumn = ["Name", "Email", "Phone", "Status", "Created Date"];
        const tableRows = [];

        filteredRows.forEach(row => {
            const rowData = [
                row.name,
                row.email,
                row.phone,
                row.status,
                row.created,
            ];
            tableRows.push(rowData);
        });

        doc.text("Leads Report", 14, 15);
        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 20,
        });

        doc.save("leads_report.pdf");
    };

    return (
        <Box
            sx={{
                padding: "24px",
                marginTop: "87px",
                marginLeft: "90px",
                backgroundColor: BG,
                minHeight: "calc(100vh - 87px)",
                fontFamily: "'Inter', sans-serif",
            }}
        >
            <Sidebar />
            <TopNavbar />

            {/* Main Container Card */}
            <Box
                sx={{
                    backgroundColor: "#fff",
                    borderRadius: "16px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                    overflow: "hidden",
                    p: 3,
                }}
            >
                {/* ROW 1: Title + Action Buttons */}
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={4}
                >
                    <Typography variant="h5" fontWeight={700} color="#1e293b">
                        Leads
                    </Typography>
                    <Stack direction="row" spacing={2}>
                        <Button
                            variant="outlined"
                            onClick={handleExport}
                            sx={{
                                borderRadius: "8px",
                                textTransform: "none",
                                borderColor: "#e2e8f0",
                                color: "#64748b",
                                fontWeight: 600,
                                padding: "8px 24px",
                                "&:hover": { borderColor: "#cbd5e1", backgroundColor: "#f8fafc" },
                            }}
                        >
                            Import
                        </Button>
                        <Button
                            variant="contained"
                            onClick={() => {
                                setEditData(null);
                                setDrawerOpen(true);
                            }}
                            sx={{
                                backgroundColor: PRIMARY,
                                borderRadius: "8px",
                                textTransform: "none",
                                fontWeight: 600,
                                padding: "8px 24px",
                                boxShadow: "0 4px 6px -1px rgba(91, 77, 219, 0.2)",
                                "&:hover": { backgroundColor: "#4f46e5" },
                            }}
                        >
                            Create
                        </Button>
                    </Stack>
                </Stack>

                {/* ROW 2: Search + Pagination */}
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={4}
                    flexWrap="wrap"
                    gap={2}
                >
                    {/* Search */}
                    <TextField
                        size="small"
                        placeholder="Search phone, name, email"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        sx={{
                            width: 350,
                            "& .MuiOutlinedInput-root": {
                                backgroundColor: "#f8fafc",
                                borderRadius: "8px",
                                "& fieldset": { borderColor: "#e2e8f0" },
                                "&:hover fieldset": { borderColor: "#cbd5e1" },
                                "&.Mui-focused fieldset": { borderColor: PRIMARY },
                            },
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" sx={{ color: "#94a3b8" }} />
                                </InputAdornment>
                            ),
                        }}
                    />

                    {/* Pagination */}
                    <Stack direction="row" alignItems="center" spacing={2}>
                        <Button
                            startIcon={<span style={{ marginRight: 4 }}>←</span>}
                            disabled={page === 1}
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            sx={{
                                textTransform: "none",
                                color: "#64748b",
                                "&:disabled": { color: "#cbd5e1" }
                            }}
                        >
                            Previous
                        </Button>

                        <Pagination
                            count={pageCount}
                            page={page}
                            onChange={(_, v) => setPage(v)}
                            shape="rounded"
                            hidePrevButton
                            hideNextButton
                            sx={{
                                "& .MuiPaginationItem-root": {
                                    fontFamily: "inherit",
                                    fontWeight: 500,
                                    color: "#64748b",
                                    "&.Mui-selected": {
                                        backgroundColor: PRIMARY,
                                        color: "#fff",
                                        fontWeight: 600,
                                        "&:hover": { backgroundColor: "#4f46e5" }
                                    }
                                }
                            }}
                        />

                        <Button
                            endIcon={<span style={{ marginLeft: 4 }}>→</span>}
                            disabled={page === pageCount}
                            onClick={() => setPage(p => Math.min(pageCount, p + 1))}
                            sx={{
                                textTransform: "none",
                                color: PRIMARY,
                                fontWeight: 600,
                                "&:disabled": { color: "#cbd5e1" }
                            }}
                        >
                            Next
                        </Button>
                    </Stack>
                </Stack>

                {/* ROW 3: Filters */}
                <Stack direction="row" spacing={2} mb={4}>
                    <TextField
                        select
                        size="small"
                        value={filters.status}
                        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                        SelectProps={{
                            displayEmpty: true,
                            renderValue: (selected) => {
                                if (!selected) {
                                    return <span style={{ color: "#64748b" }}>Lead Status</span>;
                                }
                                return selected;
                            },
                        }}
                        sx={{
                            minWidth: 180,
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "8px",
                                "& fieldset": { borderColor: "#e2e8f0" }
                            },
                        }}
                    >
                        <MenuItem value="">Lead Status</MenuItem>
                        {Object.keys(STATUS_COLORS).map((s) => (
                            <MenuItem key={s} value={s}>
                                {s}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        type="date"
                        size="small"
                        value={filters.created}
                        onChange={(e) => setFilters({ ...filters, created: e.target.value })}
                        sx={{
                            minWidth: 180,
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "8px",
                                "& fieldset": { borderColor: "#e2e8f0" }
                            }
                        }}
                    />
                </Stack>

                {/* ROW 4: Table */}
                <Box
                    sx={{
                        borderRadius: "0px", // Resetting since it's inside the card
                        overflow: "visible", // Allow dropdowns to overflow if needed, but table handles its own scroll
                    }}
                >
                    <Table>
                        <TableHead sx={{ backgroundColor: PRIMARY }}>
                            <TableRow>
                                <TableCell padding="checkbox">
                                    <Checkbox
                                        sx={{ color: "#fff", "&.Mui-checked": { color: "#fff" } }}
                                        checked={pageRows.length > 0 && selected.length === pageRows.length}
                                        indeterminate={selected.length > 0 && selected.length < pageRows.length}
                                        onChange={handleSelectAll}
                                    />
                                </TableCell>
                                {["NAME", "EMAIL", "PHONE NUMBER", "CREATED DATE", "LEAD STATUS", "ACTIONS"].map(
                                    (head) => (
                                        <TableCell
                                            key={head}
                                            sx={{ color: "#fff", fontWeight: 600, fontSize: "12px" }}
                                        >
                                            {head}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {pageRows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    hover
                                    onClick={() => handleRowClick(row.id)}
                                    sx={{ cursor: "pointer" }}
                                >
                                    <TableCell padding="checkbox">
                                        <Checkbox
                                            checked={selected.includes(row.id)}
                                            onChange={() => handleSelect(row.id)}
                                            onClick={(e) => e.stopPropagation()}
                                            sx={{ "&.Mui-checked": { color: PRIMARY } }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" color="#1e293b" fontWeight={500}>
                                            {row.name}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" color="#64748b">
                                            {row.email}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" color="#64748b">
                                            {row.phone}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" color="#64748b">
                                            {row.created}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={row.status}
                                            size="small"
                                            sx={{
                                                backgroundColor: STATUS_COLORS[row.status]?.bg || "#f3f4f6",
                                                color: STATUS_COLORS[row.status]?.color || "#6b7280",
                                                fontWeight: 500,
                                                fontSize: "12px",
                                                borderRadius: "6px",
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={0.5}>
                                            <Tooltip title="Edit">
                                                <IconButton
                                                    size="small"
                                                    onClick={(e) => handleEdit(row, e)}
                                                    sx={{ color: PRIMARY }}
                                                >
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Delete">
                                                <IconButton
                                                    size="small"
                                                    onClick={(e) => handleDelete(row.id, e)}
                                                    sx={{ color: "#dc2626" }}
                                                >
                                                    <DeleteIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Box>

                {/* CREATE / EDIT DRAWER */}
                <CreateLead
                    open={drawerOpen}
                    onClose={() => setDrawerOpen(false)}
                    onSave={handleSave}
                    editData={editData}
                />
            </Box>
        </Box>
    );
}
