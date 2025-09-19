import { useEffect } from "react";
import {
  Brightness4,
  Brightness7,
  Logout,
  Apple,
  Window,
} from "@mui/icons-material"; // 🔹 Added OS icons
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppTheme } from "./themeContext";

export default function ThemeToggle({ pageTitle, ExtraItems }) {
  const { mode, toggleTheme, osTheme, toggleOsTheme } = useAppTheme(); // 🔹 new hooks
  const navigate = useNavigate();

  const logout = () => {
    navigate("/home");
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl + ,
      if (e.ctrlKey && e.key === ",") {
        e.preventDefault();
        toggleTheme();
      }

      // Ctrl + Shift + L
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        logout();
      }

      // Ctrl + .
      if (e.ctrlKey && e.key === ".") {
        e.preventDefault();
        toggleOsTheme();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleTheme, toggleOsTheme, logout]);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Typography variant="h5" sx={{ mb: 2 }}>
        {pageTitle}
      </Typography>
      {ExtraItems && ExtraItems}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Light/Dark Theme Toggle */}
        <Tooltip title="Switch theme (Ctrl+,)" arrow>
          <IconButton color="inherit" onClick={toggleTheme}>
            {mode === "light" ? <Brightness4 /> : <Brightness7 />}
          </IconButton>
        </Tooltip>

        {/* Mac/Windows Toggle */}
        <Tooltip title="Switch OS style (Ctrl+.)" arrow>
          <IconButton color="inherit" onClick={toggleOsTheme}>
            {osTheme === "mac" ? (
              <Apple sx={{ color: "black" }} />
            ) : osTheme === "windows" ? (
              <Window sx={{ color: "blue" }} />
            ) : (
              <Apple sx={{ color: "grey" }} /> // default: show Mac faded
            )}
          </IconButton>
        </Tooltip>

        {/* Logout */}
        <Tooltip title="Logout (Ctrl+Shift+L)" arrow>
          <IconButton color="inherit" onClick={logout}>
            <Logout sx={{ color: "tomato" }} />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}
