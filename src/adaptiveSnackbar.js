import React, { useEffect, useState } from "react";
import { Snackbar, Button, Box, Typography, useTheme } from "@mui/material";
import { useAppTheme } from "./theme/themeContext";

export default function AdaptiveSnackbar({
  open: externalOpen,
  onClose,
  message = "Do you want to enable adaptive mode?",
  onYes,
  onNo,
}) {
  const theme = useTheme();
  const { osTheme } = useAppTheme();

  const [open, setOpen] = useState(externalOpen);

  useEffect(() => {
    setOpen(externalOpen);
  }, [externalOpen]);

  const handleClose = () => {
    setOpen(false);
    onClose?.();
  };

  const getBackgroundColor = () => {
    if (osTheme === "mac") {
      return theme.palette.mode === "dark"
        ? "rgba(28,28,30,0.85)"
        : "rgba(245,245,247,0.85)";
    }
    return theme.palette.background.paper;
  };

  return (
    <Snackbar
        open={!!prompt}
        onClose={handleClose}
        message={`You often press. Use it as shortcut?`}
        action={
          <>
            <Button color="inherit" size="small" onClick={() => console.log("YES")}>
              Yes
            </Button>
            <Button color="inherit" size="small" onClick={handleClose}>
              No
            </Button>
          </>
        }
      />
  );
}
