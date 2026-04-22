import { alpha, Box, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { tigLogo } from "@/assets/png";
import Image from "next/image";

const TRANSITION = "all 0.25s cubic-bezier(0.4,0,0.2,1)";

function Logo({ collapsed }: Readonly<{ collapsed: boolean }>) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        px: collapsed ? 1.5 : 2.5,
        py: 1.5,
        minHeight: 64,
        borderBottom: "1px solid",
        borderColor: alpha(theme.palette.divider, 0.6),
        backdropFilter: "blur(6px)",
        transition: TRANSITION,
      }}
    >
      {/* Icon mark */}
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: "12px",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: alpha("#000080", 0.08),
          transition: TRANSITION,

          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            borderRadius: "12px",
            padding: "1px",
            background: "#000080",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            opacity: 0.6,
          },

          "&:hover": {
            transform: "scale(1.05)",
            boxShadow: `0 4px 20px ${alpha("#000080", 0.25)}`,
          },
        }}
      >
        <Image width={26} height={26} alt="logo" src={tigLogo} />
      </Box>

      {/* Wordmark */}
      <Box
        sx={{
          opacity: collapsed ? 0 : 1,
          transform: collapsed ? "translateX(-8px)" : "translateX(0)",
          transition: TRANSITION,
          pointerEvents: collapsed ? "none" : "auto",
          whiteSpace: "nowrap",
        }}
      >
        <Typography
          sx={{
            fontWeight: 900,
            fontSize: "1rem",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,

            ...(theme.palette.mode === "dark"
              ? {
                  color: "#fff",
                }
              : {
                  background: "#000080",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }),
          }}
        >
          TRUEIGTECH
        </Typography>

        <Typography
          sx={{
            fontSize: "0.6rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: theme.palette.text.secondary,
            mt: 0.3,
          }}
        >
          CRM PLATFORM
        </Typography>
      </Box>
    </Box>
  );
}

export default Logo;
