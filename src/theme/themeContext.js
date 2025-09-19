// theme/themeContext.js
import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
} from "react";
import { ThemeProvider } from "@mui/material/styles";
import { buildTheme } from "./themeConfig";

const ThemeContext = createContext();

export function AppThemeProvider({ app, children }) {
  const themeKey = `theme-${app}`; // per-page theme (light/dark)
  const crossKey = "crossPlatform"; // flag
  const crossModeKey = "crossPlatformMode"; // shared mode when cross=true
  const osGlobalKey = "osTheme-global"; // shared osTheme when cross=true
  const osPageKey = `osTheme-${app}`; // per-page osTheme when cross=false

  const [mode, setMode] = useState("light");
  const [crossPlatform, setCrossPlatform] = useState(false);
  const [osTheme, setOsTheme] = useState(null); // "mac" | "windows" | null

  // ---------- INITIAL LOAD ----------
  useEffect(() => {
    try {
      const savedCross = localStorage.getItem(crossKey) === "true";
      const savedLocalMode = localStorage.getItem(themeKey);

      setCrossPlatform(savedCross);

      if (savedCross) {
        // use global mode + global osTheme
        const globalMode =
          localStorage.getItem(crossModeKey) || savedLocalMode || "light";
        setMode(globalMode);

        const globalOs = localStorage.getItem(osGlobalKey);
        if (globalOs) setOsTheme(globalOs);
      } else {
        // use local per-page mode + local per-page osTheme
        setMode(savedLocalMode || "light");

        const pageOs = localStorage.getItem(osPageKey);
        if (pageOs) setOsTheme(pageOs);
      }
    } catch (err) {
      console.warn("theme init error", err);
    }
  }, [themeKey, osPageKey]);

  // ---------- PERSIST MODE ----------
  useEffect(() => {
    try {
      if (crossPlatform) {
        localStorage.setItem(crossModeKey, mode);
      } else {
        localStorage.setItem(themeKey, mode);
      }
    } catch (err) {
      console.warn("theme save error", err);
    }
  }, [mode, crossPlatform, themeKey]);

  // Persist crossPlatform flag
  useEffect(() => {
    try {
      localStorage.setItem(crossKey, crossPlatform ? "true" : "false");
    } catch (err) {
      console.warn("crossPlatform save error", err);
    }
  }, [crossPlatform]);

  // Persist osTheme
  useEffect(() => {
    try {
      if (crossPlatform) {
        if (osTheme) localStorage.setItem(osGlobalKey, osTheme);
        else localStorage.removeItem(osGlobalKey);
      } else {
        if (osTheme) localStorage.setItem(osPageKey, osTheme);
        else localStorage.removeItem(osPageKey);
      }
    } catch (err) {
      console.warn("osTheme save error", err);
    }
  }, [osTheme, crossPlatform, osPageKey]);

  // ---------- CROSS-PLATFORM TOGGLE ----------
  useEffect(() => {
    try {
      if (crossPlatform) {
        // enabling: adopt global mode & osTheme
        const globalMode =
          localStorage.getItem(crossModeKey) ||
          localStorage.getItem(themeKey) ||
          mode ||
          "light";
        setMode(globalMode);
        localStorage.setItem(crossModeKey, globalMode);

        const globalOs = localStorage.getItem(osGlobalKey);
        if (globalOs) setOsTheme(globalOs);
      } else {
        // disabling: restore page-specific settings
        const savedLocal = localStorage.getItem(themeKey);
        if (savedLocal) setMode(savedLocal);

        const pageOs = localStorage.getItem(osPageKey);
        if (pageOs) setOsTheme(pageOs);
      }
    } catch (err) {
      console.warn("crossPlatform change handler error", err);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [crossPlatform]);

  // ---------- STORAGE EVENT ----------
  useEffect(() => {
    const handler = (e) => {
      if (!e.key) return;

      try {
        if (e.key === crossKey) {
          const newCross = e.newValue === "true";
          setCrossPlatform(newCross);
          if (newCross) {
            const newMode =
              localStorage.getItem(crossModeKey) ||
              localStorage.getItem(themeKey) ||
              "light";
            setMode(newMode);
            const newOs = localStorage.getItem(osGlobalKey);
            if (newOs) setOsTheme(newOs);
          } else {
            const localMode = localStorage.getItem(themeKey);
            if (localMode) setMode(localMode);
            const localOs = localStorage.getItem(osPageKey);
            if (localOs) setOsTheme(localOs);
          }
        }

        if (crossPlatform && e.key === crossModeKey) {
          setMode(e.newValue || "light");
        }

        if (!crossPlatform && e.key === themeKey) {
          setMode(e.newValue || "light");
        }

        if (crossPlatform && e.key === osGlobalKey) {
          setOsTheme(e.newValue);
        }

        if (!crossPlatform && e.key === osPageKey) {
          setOsTheme(e.newValue);
        }
      } catch (err) {
        console.warn("storage event error", err);
      }
    };

    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [themeKey, osPageKey, crossPlatform]);

  // ---------- TOGGLES ----------
  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const toggleCrossPlatform = () => {
    setCrossPlatform((p) => !p);
  };

  const toggleOsTheme = () => {
    setOsTheme((prev) => {
      if (prev === "mac") return "windows";
      if (prev === "windows") return null;
      return "mac";
    });
  };

  // ---------- BUILD THE THEME ----------
  const theme = useMemo(() => {
    return buildTheme({ app, mode, osTheme });
  }, [app, mode, osTheme]);

  return (
    <ThemeContext.Provider
      value={{
        mode,
        toggleTheme,
        crossPlatform,
        toggleCrossPlatform,
        osTheme,
        setOsTheme,
        toggleOsTheme,
      }}
    >
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
}

export const useAppTheme = () => useContext(ThemeContext);
