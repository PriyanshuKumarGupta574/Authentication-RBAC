import {
  Box,
  Button,
  Paper,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

type Props = {
  type: "login" | "signup";
};

const AuthCard = ({ type }: Props) => {
  const [tab, setTab] = useState(type === "login" ? 0 : 1);
  const navigate = useNavigate();

  const handleTabChange = (_: any, value: number) => {
    setTab(value);
    navigate(value === 0 ? "/login" : "/signup");
  };

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 128px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #0b5ed7 0%, #084298 100%)",
      }}
    >
      <Paper sx={{ width: 350, p: 3 }}>
        <Typography variant="h5" textAlign="center" mb={2}>
          {tab === 0 ? "Login Form" : "Signup Form"}
        </Typography>

        <Tabs
          value={tab}
          onChange={handleTabChange}
          centered
          sx={{ mb: 2 }}
        >
          <Tab label="Login" />
          <Tab label="Signup" />
        </Tabs>

        <TextField
          fullWidth
          label="Email Address"
          margin="normal"
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
        />

        {tab === 1 && (
          <TextField
            fullWidth
            label="Confirm Password"
            type="password"
            margin="normal"
          />
        )}

        {tab === 0 && (
          <Typography
            variant="body2"
            color="primary"
            sx={{ cursor: "pointer", mb: 2 }}
          >
            Forgot password?
          </Typography>
        )}

        <Button
          fullWidth
          variant="contained"
          sx={{ py: 1.2 }}
        >
          {tab === 0 ? "Login" : "Signup"}
        </Button>

        {tab === 0 && (
          <Typography
            variant="body2"
            textAlign="center"
            mt={2}
          >
            Not a member?{" "}
            <span
              style={{ color: "#0b5ed7", cursor: "pointer" }}
              onClick={() => navigate("/signup")}
            >
              Signup now
            </span>
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default AuthCard;
