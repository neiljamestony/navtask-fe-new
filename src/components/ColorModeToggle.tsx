import { useContext } from "react";
import { IconButton, Tooltip } from "@mui/material";
import { Moon, Sun } from "lucide-react";
import { ColorModeContext } from "../ColorModeContext";

export default function ColorModeToggle() {
  const { mode, toggleColorMode } = useContext(ColorModeContext);
  const nextMode = mode === "dark" ? "light" : "dark";

  return (
    <Tooltip title={`Switch to ${nextMode} mode`} arrow>
      <IconButton
        color="inherit"
        aria-label={`Switch to ${nextMode} mode`}
        onClick={toggleColorMode}
      >
        {mode === "dark" ? <Sun size={19} /> : <Moon size={19} />}
      </IconButton>
    </Tooltip>
  );
}
