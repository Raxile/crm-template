// not-found.tsx is a Server Component by default.
// The root app/not-found.tsx also handles all globally unmatched URLs.

import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import HomeIcon from "@mui/icons-material/Home";
import BackButton from "../components/ui/BackButton";

export const metadata = {
  title: "404 — Page Not Found",
};

export default function NotFound() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh",
        p: 3,
        textAlign: "center",
      }}
    >
      <Box sx={{ maxWidth: 480 }}>
        {/* Large 404 numeral */}
        <Typography
          component="p"
          sx={{
            fontSize: { xs: "7rem", md: "10rem" },
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            background: "linear-gradient(135deg, #6C63FF 0%, #00D4AA 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            mb: 1,
            userSelect: "none",
          }}
        >
          404
        </Typography>

        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
          Page not found
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4, lineHeight: 1.7 }}
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Check the URL or navigate back to the dashboard.
        </Typography>

        <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", flexWrap: "wrap" }}>
        <Link  href="/">
          <Button
            variant="contained"
            color="primary"
            startIcon={<HomeIcon />}
            size="large"
          >
            Go to Dashboard
          </Button>
          </Link>
          <BackButton />
        </Box>
      </Box>
    </Box>
  );
}
