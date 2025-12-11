import * as React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import MenuIcon from "@mui/icons-material/Menu";
import logo from "../assets/images/project-logo.jpeg";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

const pages = [
  { name: "Home", path: "/" },
  { name: "Check Plagiarism", path: "/check-plagiarism" },
  { name: "Compare Texts", path: "/compare-texts" },
  { name: "Compare Documents", path: "/compare-documents" },
  { name: "About Us", path: "/aboutus" },
];

const settings = ["Profile", "Account", "Dashboard", "Logout"];

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [logoutMessage, setLogoutMessage] = React.useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token);
  }, []);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setLogoutMessage(true);
    navigate("/signin", { state: { from: location } });
  };
  const handleCloseSnackbar = () => {
    setLogoutMessage(false);
  };

  return (
    <>
      <AppBar position="static">
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            {/* Logo */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <img
                src={logo}
                alt="Logo"
                style={{
                  height: "50px",
                  width: "50px",
                  borderRadius: "50%",
                  marginRight: "10px",
                }}
              />
              <Typography
                variant="h6"
                noWrap
                component={NavLink}
                to="/"
                sx={{
                  mr: 2,
                  fontFamily: "monospace",
                  fontWeight: 700,
                  color: "white",
                  textDecoration: "none",
                  fontSize: { xs: "1rem", md: "1.5rem" },
                }}
              >
                Content Examiner
              </Typography>
            </Box>

            {/* Mobile Menu Icon */}
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "flex", md: "none" },
                justifyContent: "end",
              }}
            >
              <IconButton
                size="large"
                aria-label="menu"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
            </Box>

            {/* Mobile Nav Menu */}
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              keepMounted
              transformOrigin={{ vertical: "top", horizontal: "right" }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
            >
              {pages.map((page) => (
                <MenuItem
                  key={page.name}
                  component={NavLink}
                  to={page.path}
                  onClick={handleCloseNavMenu}
                >
                  <Typography textAlign="center">{page.name}</Typography>
                </MenuItem>
              ))}
            </Menu>

            {/* Desktop Navigation */}
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", md: "flex" },
                justifyContent: "center",
              }}
            >
              {pages.map((page) => (
                <Button
                  key={page.name}
                  component={NavLink}
                  to={page.path}
                  sx={{
                    my: 2,
                    color: "white",
                    fontWeight: "600",
                    "&.active": { borderBottom: "2px solid #fff" },
                  }}
                >
                  {page.name}
                </Button>
              ))}
            </Box>

            {/* Auth Buttons and Avatar */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Button
                component={NavLink}
                to="/signin"
                variant="outlined"
                sx={{
                  borderColor: "white",
                  color: "white",
                  fontWeight: "600",
                  borderRadius: "30px",
                  px: 2,
                  mr: 1,
                  fontSize: { xs: "0.7rem", md: "0.9rem" },
                  "&:hover": {
                    backgroundColor: "#fff",
                    color: "#7303c0",
                  },
                }}
              >
                Login
              </Button>
              <Button
                component={NavLink}
                to="/signup"
                variant="contained"
                sx={{
                  backgroundColor: "#fff",
                  color: "#7303c0",
                  fontWeight: "600",
                  borderRadius: "30px",
                  px: 2,
                  mr: 2,
                  fontSize: { xs: "0.7rem", md: "0.9rem" },
                  "&:hover": {
                    backgroundColor: "#fdeff9",
                  },
                }}
              >
                Signup
              </Button>

              {/* User Avatar */}
              <Tooltip title="Open settings">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar
                    alt="User"
                    src="src/assets/images/avatar.jpg"
                    sx={{
                      width: { xs: 30, md: 40 },
                      height: { xs: 30, md: 40 },
                    }}
                  />
                </IconButton>
              </Tooltip>
              <Menu
                sx={{ mt: "45px" }}
                id="menu-appbar-user"
                anchorEl={anchorElUser}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
                keepMounted
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                {settings.map((setting) => (
                  <MenuItem
                    key={setting}
                    onClick={
                      setting === "Logout" ? handleLogout : handleCloseUserMenu
                    }
                  >
                    <Typography textAlign="center">{setting}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      <Snackbar
        open={logoutMessage}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{ width: "100%" }}
        >
          You have successfully logged out!
        </Alert>
      </Snackbar>
    </>
  );
}

export default Navbar;
