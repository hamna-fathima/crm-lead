import { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Snackbar,
} from "@mui/material";
import DashboardLayout from "../../layout/DashboardLayout";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({});
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (storedUser) {
      setUser(storedUser);
      setForm(storedUser);
    }
  }, []);

  if (!user) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) =>
      u.id === user.id ? { ...u, ...form } : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", JSON.stringify(form));

    setUser(form);
    setEditMode(false);
    setSnackbarOpen(true);
  };

  const handlePasswordChange = (e) => {
    setPasswordForm({
      ...passwordForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleResetPassword = () => {
    setPasswordError("");

    if (passwordForm.oldPassword !== user.password) {
      setPasswordError("Old password is incorrect");
      return;
    }

    if (!passwordForm.newPassword) {
      setPasswordError("New password cannot be empty");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) =>
      u.id === user.id
        ? { ...u, password: passwordForm.newPassword }
        : u
    );

    const updatedUser = {
      ...user,
      password: passwordForm.newPassword,
    };

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    setUser(updatedUser);
    setPasswordForm({ oldPassword: "", newPassword: "" });
    setSnackbarOpen(true);
  };

  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: "900px" }}>
        <Paper sx={{ p: 4, borderRadius: "12px" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography variant="h6" fontWeight={600}>
              Profile
            </Typography>

            {!editMode ? (
              <Button variant="outlined" onClick={() => setEditMode(true)}>
                Edit Profile
              </Button>
            ) : (
              <Box sx={{ display: "flex", gap: 1 }}>
                <Button
                  variant="outlined"
                  onClick={() => {
                    setEditMode(false);
                    setForm(user);
                  }}
                >
                  Cancel
                </Button>
                <Button variant="contained" onClick={handleSave}>
                  Save
                </Button>
              </Box>
            )}
          </Box>

          <Grid container spacing={3}>
            {[
              { label: "First Name", name: "firstName" },
              { label: "Last Name", name: "lastName" },
              { label: "Email", name: "email" },
              { label: "Phone", name: "phone" },
              { label: "Company", name: "company" },
              { label: "Industry", name: "industry" },
              { label: "Country", name: "country" },
            ].map((field) => (
              <Grid item xs={6} key={field.name}>
                <Typography color="text.secondary" mb={0.5}>
                  {field.label}
                </Typography>

                {editMode ? (
                  <TextField
                    fullWidth
                    size="small"
                    name={field.name}
                    value={form[field.name] || ""}
                    onChange={handleChange}
                  />
                ) : (
                  <Typography>{user[field.name] || "-"}</Typography>
                )}
              </Grid>
            ))}
          </Grid>

          <Box sx={{ mt: 5 }}>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>
              Reset Password
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  type="password"
                  name="oldPassword"
                  label="Old Password"
                  value={passwordForm.oldPassword}
                  onChange={handlePasswordChange}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  fullWidth
                  size="small"
                  type="password"
                  name="newPassword"
                  label="New Password"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                />
              </Grid>
            </Grid>

            {passwordError && (
              <Typography color="error" mt={1}>
                {passwordError}
              </Typography>
            )}

            <Button sx={{ mt: 2 }} variant="contained" onClick={handleResetPassword}>
              Update Password
            </Button>
          </Box>
        </Paper>
      </Box>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        message="Profile updated successfully"
      />
    </DashboardLayout>
  );
};

export default ProfilePage;
