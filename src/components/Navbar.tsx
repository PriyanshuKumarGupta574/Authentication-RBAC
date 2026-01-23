import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Menu,
  MenuItem,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { isAuthenticated, role, login, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (selectedRole: "admin" | "author" | "user") => {
    login(selectedRole);
    navigate(`/${selectedRole}/dashboard`);
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Auth App By Priyanshu Kumar Gupta
        </Typography>

        {!isAuthenticated ? (
          <>
            <Button
              color="inherit"
              onClick={(e) => setAnchorEl(e.currentTarget)}
            >
              Login as
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
            >
              <MenuItem onClick={() => handleLogin("admin")}>
                Admin
              </MenuItem>
              <MenuItem onClick={() => handleLogin("author")}>
                Author
              </MenuItem>
              <MenuItem onClick={() => handleLogin("user")}>
                User
              </MenuItem>
            </Menu>
          </>
        ) : (
          <>
            <Typography sx={{ mr: 2 }}>
              Role: {role?.toUpperCase()}
            </Typography>
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;



