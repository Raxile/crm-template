"use client";

import { Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  return (
    <Button
      variant="outlined"
      color="inherit"
      startIcon={<ArrowBackIcon />}
      onClick={() => router.back()}
      size="large"
    >
      Go back
    </Button>
  );
}
