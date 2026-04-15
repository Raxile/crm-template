"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Alert, AlertColor, Slide, Snackbar } from "@mui/material";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ToastOptions {
  message: string;
  severity?: AlertColor;
  duration?: number;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => void;
  showError: (message: string) => void;
  showSuccess: (message: string) => void;
  showInfo: (message: string) => void;
  showWarning: (message: string) => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
  showError: () => {},
  showSuccess: () => {},
  showInfo: () => {},
  showWarning: () => {},
});

export const useToast = () => useContext(ToastContext);

// ─── Provider ─────────────────────────────────────────────────────────────────

interface ToastState {
  open: boolean;
  message: string;
  severity: AlertColor;
  duration: number;
}

const DEFAULT_STATE: ToastState = {
  open: false,
  message: "",
  severity: "info",
  duration: 4000,
};

export default function ToastProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [toast, setToast] = useState<ToastState>(DEFAULT_STATE);

  const showToast = useCallback(
    ({ message, severity = "info", duration = 4000 }: ToastOptions) => {
      setToast({ open: true, message, severity, duration });
    },
    []
  );

  const showError = useCallback(
    (message: string) => showToast({ message, severity: "error", duration: 6000 }),
    [showToast]
  );
  const showSuccess = useCallback(
    (message: string) => showToast({ message, severity: "success" }),
    [showToast]
  );
  const showInfo = useCallback(
    (message: string) => showToast({ message, severity: "info" }),
    [showToast]
  );
  const showWarning = useCallback(
    (message: string) => showToast({ message, severity: "warning", duration: 5000 }),
    [showToast]
  );

  const contextValue = useMemo(
    () => ({ showToast, showError, showSuccess, showInfo, showWarning }),
    [showToast, showError, showSuccess, showInfo, showWarning]
  );

  const handleClose = (_: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === "clickaway") return;
    setToast((prev) => ({ ...prev, open: false }));
  };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}

      <Snackbar
        open={toast.open}
        autoHideDuration={toast.duration}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        slots={{ transition: Slide }}
        slotProps={{ transition: { direction: "up" } as object }}
      >
        <Alert
          onClose={handleClose}
          severity={toast.severity}
          variant="filled"
          sx={{
            width: "100%",
            minWidth: 280,
            fontWeight: 500,
            borderRadius: 2,
            boxShadow: 4,
          }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </ToastContext.Provider>
  );
}
