import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Box,
    Typography,
    Stack,
    Button,
    Grid,
    Paper,
    Tabs,
    Tab,
    TextField,
    IconButton,
    Divider,
    Avatar,
    Drawer,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from "@mui/material";
import Sidebar from "../../layout/Sidebar";
import TopNavbar from "../../layout/TopNavbar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import EmailIcon from "@mui/icons-material/Email";
import NoteIcon from "@mui/icons-material/Note";
import EventIcon from "@mui/icons-material/Event";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import CallIcon from "@mui/icons-material/Call";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CircleIcon from "@mui/icons-material/Circle";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import AddIcon from "@mui/icons-material/Add";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CloseIcon from "@mui/icons-material/Close";
import { useLeads } from "../../context/LeadsContext";
import { toast } from "react-toastify";

/* ================= THEME ================= */
const PRIMARY = "#5B4DDB";
const BG = "#f8f9fc";
const BORDER = "#e2e8f0";

/* ================= DATA ================= */
const TAB_LABELS = ["Activity", "Notes", "Emails", "Calls", "Tasks", "Meetings"];

const UPCOMING_TASKS = [
    {
        id: 1,
        type: "Task",
        title: "Prepare quote for Jane Cooper",
        assignedTo: "Maria Johnson",
        dueDate: "June 24, 2025 at 5:30PM",
        overdue: true,
    },
    {
        id: 2,
        type: "Task",
        title: "Prepare quote for Jane Cooper",
        assignedTo: "Maria Johnson",
        dueDate: "June 24, 2025 at 5:30PM",
        overdue: true,
    },
];

const HISTORY_ACTIVITIES = [
    {
        id: 3,
        type: "Call",
        title: "Call from Maria Johnson",
        desc: "Brought Maria through our latest product line. She's interested and is going to get back to me.",
        date: "June 24, 2025 at 5:30PM",
    },
    {
        id: 4,
        type: "Meeting",
        title: "Meeting Maria Johnson and Jane Cooper",
        desc: "Let's discuss our new product line.",
        date: "June 24, 2025 at 5:30PM",
    },
    {
        id: 5,
        type: "Email",
        title: "Email tracking",
        desc: "Jane Cooper opened Hello there",
        date: "June 24, 2025 at 5:30PM",
    },
    {
        id: 6,
        type: "Note",
        title: "Note by Maria Johnson",
        desc: "Sample Note",
        date: "June 24, 2025 at 5:30PM",
    },
];

export default function LeadDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getLead, updateLead } = useLeads();
    const [activitySearch, setActivitySearch] = useState("");
    const [activeTab, setActiveTab] = useState(0);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const lead = getLead(id);

    // Form State
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        title: "",
        status: "",
    });

    useEffect(() => {
        if (lead) {
            setForm({
                firstName: lead.firstName || "",
                lastName: lead.lastName || "",
                email: lead.email || "",
                phone: lead.phone || "",
                title: lead.title || "",
                status: lead.status || "New",
            });
        }
    }, [lead]);

    // Tab Filtering Logic
    const getTabFilter = (task) => {
        if (activeTab === 0) return true; // Activity (All)
        if (activeTab === 1) return task.type === "Note";
        if (activeTab === 2) return task.type === "Email";
        if (activeTab === 3) return task.type === "Call";
        if (activeTab === 4) return task.type === "Task";
        if (activeTab === 5) return task.type === "Meeting";
        return true;
    };

    // Filter activities based on search AND tabs
    const filteredUpcoming = UPCOMING_TASKS.filter(task =>
        (task.title.toLowerCase().includes(activitySearch.toLowerCase()) ||
            task.assignedTo.toLowerCase().includes(activitySearch.toLowerCase())) &&
        getTabFilter(task)
    );

    const filteredHistory = HISTORY_ACTIVITIES.filter(activity =>
        (activity.title.toLowerCase().includes(activitySearch.toLowerCase()) ||
            (activity.desc && activity.desc.toLowerCase().includes(activitySearch.toLowerCase()))) &&
        getTabFilter(activity)
    );

    const handleConvert = () => {
        // Mock conversion logic
        toast.success("Lead converted to Deal successfully!");
        // In a real app, this would navigate to Deals or open a modal
    };

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    const handleSave = () => {
        if (!form.firstName || !form.lastName) {
            toast.error("Name is required");
            return;
        }
        updateLead(lead.id, {
            ...form,
            name: `${form.firstName} ${form.lastName}`
        });
        setDrawerOpen(false);
    };

    const handleEditClick = () => {
        setDrawerOpen(true);
    };

    if (!lead) {
        return (
            <Box
                sx={{
                    padding: "24px",
                    marginTop: "87px",
                    marginLeft: "90px",
                    backgroundColor: BG,
                    minHeight: "calc(100vh - 87px)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                <Sidebar />
                <TopNavbar />
                <Typography variant="h6" color="text.secondary">Lead not found</Typography>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                padding: "24px",
                marginTop: "87px",
                marginLeft: "90px",
                backgroundColor: BG,
                minHeight: "calc(100vh - 87px)",
            }}
        >
            <Sidebar />
            <TopNavbar />

            <Box sx={{ maxWidth: "100%", margin: "0 auto", paddingLeft: 2, paddingRight: 2 }}>
                <Button
                    startIcon={<ArrowBackIosIcon />}
                    onClick={() => navigate("/leads")}
                    sx={{ color: "#64748b", textTransform: "none", mb: 2 }}
                >
                    Leads
                </Button>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", md: "280px 1fr 300px" },
                        gap: 3,
                        alignItems: "start"
                    }}
                >
                    {/* LEFT SIDE: INFO */}
                    <Box sx={{ minWidth: 0 }}>
                        <Paper sx={{ p: 3, borderRadius: "12px", height: "100%" }}>
                            {/* HEADER */}
                            <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                                <Avatar
                                    sx={{
                                        width: 64,
                                        height: 64,
                                        bgcolor: "#e2e8f0",
                                        color: "#64748b",
                                    }}
                                />
                                <Box>
                                    <Typography variant="h6" fontWeight={700} color="#1e293b">
                                        {lead.name}
                                    </Typography>
                                    <Typography variant="body2" color="#64748b">
                                        {lead.role}
                                    </Typography>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Typography variant="body2" color="#64748b">
                                            {lead.email}
                                        </Typography>
                                        <ContentCopyIcon sx={{ fontSize: 14, color: "#94a3b8", cursor: "pointer" }} />
                                    </Stack>
                                </Box>
                            </Stack>

                            {/* ACTION BUTTONS */}
                            <Stack direction="row" spacing={1} mb={4}>
                                <ActionBtn icon={<EditIcon fontSize="small" />} label="Note" />
                                <ActionBtn icon={<EmailIcon fontSize="small" />} label="Email" />
                                <ActionBtn icon={<CallIcon fontSize="small" />} label="Call" />
                                <ActionBtn icon={<TaskAltIcon fontSize="small" />} label="Task" />
                                <ActionBtn icon={<EventIcon fontSize="small" />} label="Meet..." />
                            </Stack>

                            <Divider sx={{ mb: 3 }} />

                            {/* ABOUT THIS LEAD */}
                            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                                <Typography variant="subtitle1" fontWeight={600} color="#1e293b">
                                    About this lead
                                </Typography>
                                <IconButton size="small" onClick={handleEditClick}>
                                    <EditIcon fontSize="small" sx={{ color: PRIMARY }} />
                                </IconButton>
                            </Stack>

                            <Stack spacing={2.5}>
                                <InfoItem label="Email" value={lead.email} />
                                <InfoItem label="First Name" value={lead.firstName} />
                                <InfoItem label="Last Name" value={lead.lastName} />
                                <InfoItem label="Phone number" value={lead.phone} />
                                <InfoItem label="Lead Status" value={lead.status} />
                                <InfoItem label="Job Title" value={lead.title} />
                                <InfoItem label="Created Date" value={lead.created} />
                            </Stack>

                        </Paper>
                    </Box>

                    {/* CENTER: ACTIVITY */}
                    <Box sx={{ minWidth: 0 }}>
                        <Stack direction="row" spacing={2} mb={3}>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Search activities"
                                value={activitySearch}
                                onChange={(e) => setActivitySearch(e.target.value)}
                                InputProps={{
                                    startAdornment: <SearchIcon sx={{ color: "#94a3b8", mr: 1 }} />
                                }}
                                sx={{ bgcolor: "#fff", "& fieldset": { borderRadius: "10px" } }}
                            />
                            <Button
                                variant="contained"
                                onClick={handleConvert}
                                sx={{
                                    bgcolor: PRIMARY,
                                    textTransform: "none",
                                    borderRadius: "8px",
                                    px: 3,
                                    "&:hover": { bgcolor: "#4f46e5" }
                                }}
                            >
                                Convert
                            </Button>
                        </Stack>

                        <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
                            <Tabs value={activeTab} onChange={handleTabChange} aria-label="activity tabs">
                                {TAB_LABELS.map((label, idx) => (
                                    <Tab key={idx} label={label} sx={{ textTransform: "none", fontWeight: 500 }} />
                                ))}
                            </Tabs>
                        </Box>

                        {/* CONTENT */}
                        <Stack spacing={1}>
                            {/* UPCOMING */}
                            {filteredUpcoming.length > 0 && (
                                <Box>
                                    <Typography variant="subtitle1" fontWeight={700} color="#1e293b" mb={2}>
                                        Upcoming
                                    </Typography>
                                    <Stack spacing={2}>
                                        {filteredUpcoming.map(task => (
                                            <ActivityCard key={task.id} data={task} />
                                        ))}
                                    </Stack>
                                </Box>
                            )}

                            {/* PAST / MONTH */}
                            {filteredHistory.length > 0 && (
                                <Box>
                                    <Typography variant="subtitle1" fontWeight={700} color="#1e293b" mb={2}>
                                        June 2025
                                    </Typography>
                                    <Stack spacing={2}>
                                        {filteredHistory.map(activity => (
                                            <ActivityCard key={activity.id} data={activity} />
                                        ))}
                                    </Stack>
                                </Box>
                            )}

                            {filteredUpcoming.length === 0 && filteredHistory.length === 0 && (
                                <Box textAlign="center" py={4}>
                                    <Typography color="text.secondary">No activities found.</Typography>
                                </Box>
                            )}
                        </Stack>
                    </Box>

                    {/* RIGHT: AI SUMMARY & ATTACHMENTS */}
                    <Box sx={{ minWidth: 0 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2,
                                borderRadius: "12px",
                                border: `1px solid ${PRIMARY}`,
                                backgroundColor: "#fff",
                                mb: 3
                            }}
                        >
                            <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                                <SmartToyIcon sx={{ color: PRIMARY }} />
                                <Typography variant="subtitle1" fontWeight={700} color={PRIMARY}>
                                    AI Lead Summary
                                </Typography>
                            </Stack>
                            <Typography variant="body2" color="#1e293b" lineHeight={1.6}>
                                There are no activities associated with this lead and further details are needed to provide a comprehensive summary.
                            </Typography>
                        </Paper>

                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                            <Stack direction="row" alignItems="center" spacing={1}>
                                <KeyboardArrowDownIcon sx={{ color: PRIMARY }} />
                                <Typography variant="subtitle2" fontWeight={700} color="#1e293b">
                                    Attachments
                                </Typography>
                            </Stack>
                            <Button
                                startIcon={<AddIcon />}
                                sx={{ textTransform: "none", color: PRIMARY, fontWeight: 600 }}
                            >
                                Add
                            </Button>
                        </Stack>
                        <Typography variant="caption" color="#64748b">
                            See the files attached to your activities or uploaded to this record.
                        </Typography>
                    </Box>
                </Box>
            </Box>

            {/* EDIT DRAWER */}
            <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
                <Box sx={{ width: 450, height: "100%", display: "flex", flexDirection: "column" }}>
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        px={3}
                        py={2.5}
                        sx={{ borderBottom: `1px solid ${BORDER}` }}
                    >
                        <Typography variant="h6" fontWeight={600} color="#1e293b">
                            Edit Lead
                        </Typography>
                        <IconButton onClick={() => setDrawerOpen(false)} size="small">
                            <CloseIcon />
                        </IconButton>
                    </Stack>

                    <Box px={3} py={3} sx={{ flex: 1, overflowY: "auto" }}>
                        <Stack spacing={2.5}>
                            <TextField
                                fullWidth
                                label="First Name"
                                value={form.firstName}
                                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                                sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                            />
                            <TextField
                                fullWidth
                                label="Last Name"
                                value={form.lastName}
                                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                                sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                            />
                            <TextField
                                fullWidth
                                label="Email"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                            />
                            <TextField
                                fullWidth
                                label="Phone"
                                value={form.phone}
                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                            />
                            <TextField
                                fullWidth
                                label="Job Title"
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
                            />

                            <FormControl fullWidth>
                                <InputLabel>Status</InputLabel>
                                <Select
                                    value={form.status}
                                    label="Status"
                                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                                    sx={{ borderRadius: "10px" }}
                                >
                                    <MenuItem value="New">New</MenuItem>
                                    <MenuItem value="Open">Open</MenuItem>
                                    <MenuItem value="In Progress">In Progress</MenuItem>
                                    <MenuItem value="Lost">Lost</MenuItem>
                                    <MenuItem value="Bad Info">Bad Info</MenuItem>
                                </Select>
                            </FormControl>

                        </Stack>
                    </Box>

                    <Box p={3} sx={{ borderTop: `1px solid ${BORDER}` }}>
                        <Stack direction="row" spacing={2} justifyContent="flex-end">
                            <Button
                                variant="outlined"
                                onClick={() => setDrawerOpen(false)}
                                sx={{
                                    borderRadius: "10px",
                                    color: "#64748b",
                                    borderColor: BORDER,
                                    textTransform: "none"
                                }}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="contained"
                                onClick={handleSave}
                                sx={{
                                    borderRadius: "10px",
                                    bgcolor: PRIMARY,
                                    textTransform: "none",
                                    "&:hover": { bgcolor: "#4f46e5" }
                                }}
                            >
                                Save Changes
                            </Button>
                        </Stack>
                    </Box>
                </Box>
            </Drawer>
        </Box>
    );
}

// Sub-components for cleaner code
function ActionBtn({ icon, label }) {
    return (
        <Stack alignItems="center" spacing={0.5}>
            <IconButton
                sx={{
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    width: 40,
                    height: 40,
                    color: "#64748b",
                    "&:hover": { borderColor: PRIMARY, color: PRIMARY, bgcolor: "#e0e7ff" }
                }}
            >
                {icon}
            </IconButton>
            <Typography variant="caption" color="#64748b">{label}</Typography>
        </Stack>
    )
}

function InfoItem({ label, value }) {
    return (
        <Box>
            <Typography variant="caption" color="#64748b" display="block" mb={0.5}>
                {label}
            </Typography>
            <Typography variant="body2" color="#1e293b" fontWeight={500}>
                {value}
            </Typography>
        </Box>
    )
}

function ActivityCard({ data }) {
    const isOverdue = data.overdue;
    const isCall = data.type === "Call";
    const isMeeting = data.type === "Meeting";
    const isEmail = data.type === "Email";
    const isNote = data.type === "Note";
    const isTask = data.type === "Task";

    let icon = <CircleIcon sx={{ fontSize: 12, color: "#cbd5e1" }} />;
    if (isCall) icon = <KeyboardArrowDownIcon fontSize="small" sx={{ color: PRIMARY }} />;
    if (isMeeting) icon = <KeyboardArrowDownIcon fontSize="small" sx={{ color: PRIMARY }} />;
    if (isEmail) icon = <KeyboardArrowDownIcon fontSize="small" sx={{ color: PRIMARY }} />;
    if (isNote) icon = <KeyboardArrowDownIcon fontSize="small" sx={{ color: PRIMARY }} />;
    if (isTask) icon = <KeyboardArrowDownIcon fontSize="small" sx={{ color: PRIMARY }} />;

    return (
        <Paper
            elevation={0}
            sx={{
                p: 2,
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                display: "flex",
                gap: 2
            }}
        >
            <Box mt={0.5}>{icon}</Box>
            <Box flex={1}>
                {isTask ? (
                    <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
                        <Typography variant="body2" fontWeight={600} color="#1e293b">
                            {data.type}
                        </Typography>
                        <Typography variant="body2" color="#64748b">
                            assigned to {data.assignedTo}
                        </Typography>
                    </Stack>
                ) : (
                    <Typography variant="body2" fontWeight={600} color="#1e293b" mb={0.5}>
                        {data.title}
                    </Typography>
                )}

                {data.desc && (
                    <Typography variant="body2" color="#64748b" mb={1}>
                        {data.desc}
                    </Typography>
                )}

                {isTask && (
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <CircleIcon sx={{ fontSize: 16, color: "transparent", border: "1px solid #cbd5e1", borderRadius: "50%" }} />
                        <Typography variant="body2" color="primary">
                            {data.title}
                        </Typography>
                    </Stack>
                )}
            </Box>
            <Box>
                <Typography
                    variant="caption"
                    color={isOverdue ? "#dc2626" : "#64748b"}
                    fontWeight={isOverdue ? 600 : 400}
                >
                    {isOverdue && "Overdue : "} {data.date || data.dueDate}
                </Typography>
            </Box>
        </Paper>
    )
}

function SearchIcon(props) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
        </svg>
    )
}
