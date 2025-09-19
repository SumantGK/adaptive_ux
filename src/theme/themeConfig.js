// src/theme/themeConfig.js
import { createTheme } from "@mui/material/styles";

/**
 * Central theme definitions.
 * Exports:
 * - page1Light, page1Dark
 * - page2Light, page2Dark
 * - macLight, macDark
 * - windowsLight, windowsDark
 * - buildTheme({ app, mode, osTheme })
 */

/* common typography */
const commonTypography = {
  typography: {
    fontFamily: `"Inter", -apple-system, "SF Pro Text", "Segoe UI", Roboto, Arial, sans-serif`,
  },
};

/* ---------------- Page-specific themes (defaults when osTheme is null) ---------------- */
export const page1Light = createTheme({
  ...commonTypography,
  palette: {
    mode: "light",
    primary: { main: "#1e88e5" },
    background: { default: "#f5f5f5", paper: "#fff" },
    text: { primary: "#111", secondary: "#555" },
  },
});

export const page1Dark = createTheme({
  ...commonTypography,
  palette: {
    mode: "dark",
    primary: { main: "#90caf9" },
    background: { default: "#121212", paper: "#1b1b1b" },
    text: { primary: "#fff", secondary: "#bbb" },
  },
});

export const page2Light = createTheme({
  ...commonTypography,
  palette: {
    mode: "light",
    primary: { main: "#4caf50" },
    background: { default: "#fafafa", paper: "#fff" },
    text: { primary: "#111", secondary: "#444" },
  },
});

export const page2Dark = createTheme({
  ...commonTypography,
  palette: {
    mode: "dark",
    primary: { main: "#81c784" },
    background: { default: "#101010", paper: "#151515" },
    text: { primary: "#fff", secondary: "#ccc" },
  },
});

/* ---------------- Mac-inspired themes ---------------- */
export const macLight = createTheme({
  ...commonTypography,
  palette: {
    mode: "light",
    primary: { main: "#007aff" },
    background: { default: "rgba(245,245,247,0.95)", paper: "#ffffff" },
    text: { primary: "#000", secondary: "#555" },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          backdropFilter: "blur(8px)",
          background: "rgba(255,255,255,0.85)",
          border: "1px solid rgba(200,200,200,0.4)",
          boxShadow: "0 6px 24px rgba(0,0,0,0.08)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: "none",
          fontWeight: 500,
        },
      },
    },
    /* Ensure snackbars are visible over glass */
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          backgroundColor: "#333333",
          color: "#fff",
          borderRadius: 10,
          boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
        },
      },
    },
  },
});

/* Mac dark */
export const macDark = createTheme({
  ...commonTypography,
  palette: {
    mode: "dark",
    primary: { main: "#0a84ff" },
    background: { default: "#1c1c1e", paper: "#242426" },
    text: { primary: "#fff", secondary: "#aaa" },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          backdropFilter: "blur(6px)",
          background: "rgba(28,28,30,0.78)",
          border: "1px solid rgba(100,100,100,0.32)",
          boxShadow: "0 6px 24px rgba(0,0,0,0.6)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: "none",
          fontWeight: 500,
        },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          backgroundColor: "#424242",
          color: "#fff",
          borderRadius: 10,
          boxShadow: "0 6px 20px rgba(0,0,0,0.6)",
        },
      },
    },
  },
});

/* ---------------- Windows-inspired themes ---------------- */
export const windowsLight = createTheme({
  ...commonTypography,
  palette: {
    mode: "light",
    primary: { main: "#0078d7" },
    background: { default: "#f3f3f3", paper: "#ffffff" },
    text: { primary: "#000", secondary: "#444" },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          backgroundColor: "#ffffff",
          border: "1px solid #e0e0e0",
          boxShadow: "0 3px 10px rgba(0,0,0,0.06)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          fontWeight: 700,
          textTransform: "uppercase",
        },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          backgroundColor: "#2f2f2f",
          color: "#fff",
          borderRadius: 6,
          boxShadow: "0 4px 12px rgba(0,0,0,0.36)",
        },
      },
    },
  },
});

export const windowsDark = createTheme({
  ...commonTypography,
  palette: {
    mode: "dark",
    primary: { main: "#2899f5" },
    background: { default: "#202020", paper: "#2c2c2c" },
    text: { primary: "#fff", secondary: "#ccc" },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          backgroundColor: "#2c2c2c",
          border: "1px solid #444",
          boxShadow: "0 3px 12px rgba(0,0,0,0.6)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          fontWeight: 700,
          textTransform: "uppercase",
        },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          backgroundColor: "#3d3d3d",
          color: "#fff",
          borderRadius: 6,
          boxShadow: "0 4px 12px rgba(0,0,0,0.6)",
        },
      },
    },
  },
});

/* ---------------- buildTheme helper (matching themeContext usage) ----------------
   Usage: buildTheme({ app, mode, osTheme })
   - osTheme can be "mac", "windows", or null/undefined
   - app is "page1" or "page2" (or other)
   - mode is "light" or "dark"
*/
export function buildTheme({ app, mode, osTheme }) {
  // OS-specific override takes precedence
  if (osTheme === "mac") {
    return mode === "light" ? macLight : macDark;
  }
  if (osTheme === "windows") {
    return mode === "light" ? windowsLight : windowsDark;
  }

  // fallback to app-specific themes
  if (app === "page1") return mode === "light" ? page1Light : page1Dark;
  if (app === "page2") return mode === "light" ? page2Light : page2Dark;

  // default fallback
  return mode === "light" ? page1Light : page1Dark;
}

/* named exports already provided above */
