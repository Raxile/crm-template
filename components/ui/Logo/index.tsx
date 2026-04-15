import { alpha, Box, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";


const TRANSITION = "width 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.2s ease";


function Logo({ collapsed }: Readonly<{ collapsed: boolean }>) {
    const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.25,
        px: collapsed ? 1.75 : 2,
        py: 2,
        minHeight: 64,
        borderBottom: "1px solid",
        borderColor: "divider",
        overflow: "hidden",
        transition: TRANSITION,
      }}
    >
      {/* Icon mark */}
      <Box
        sx={{
          width: 34,
          height: 34,
          borderRadius: "9px",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
          boxShadow: `0 0 14px ${alpha(theme.palette.primary.main, 0.45)}`,
        }}
      >
        <AutoAwesomeIcon sx={{ fontSize: 17, color: "#fff" }} />
      </Box>

      {/* Wordmark */}
      <Box
        sx={{
          opacity: collapsed ? 0 : 1,
          transform: collapsed ? "translateX(-6px)" : "translateX(0)",
          transition: "opacity 0.2s ease, transform 0.25s ease",
          pointerEvents: collapsed ? "none" : "auto",
          whiteSpace: "nowrap",
          overflow: "hidden",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            fontSize: "0.975rem",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            background: `linear-gradient(90deg, ${theme.palette.primary.light}, ${theme.palette.secondary.main})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          NexAdmin
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: "text.secondary",
            fontSize: "0.58rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            lineHeight: 1,
          }}
        >
          Dashboard
        </Typography>
      </Box>
    </Box>
    );
  }

  export default Logo