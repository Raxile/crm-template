"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  IconButton,
  Badge,
  Avatar,
  InputBase,
  Menu,
  MenuItem,
  ListItemIcon,
  Divider,
  Tooltip,
  alpha,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useColorMode } from "../theme/ThemeRegistry";
import Logo from "@/components/ui/Logo";

// ─── Types ────────────────────────────────────────────────────────────────────

interface UserInfo {
  name: string;
  email: string;
  notificationCount: number;
}

interface ActionButtonProps {
  label: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  pulse?: boolean;
}

interface UserMenuProps {
  user: Readonly<UserInfo>;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const HEADER_HEIGHT = 64;

const MOCK_USER: UserInfo = {
  name: "Alex Rivera",
  email: "alex@dashboard.io",
  notificationCount: 7,
};





// ─── Search Bar ───────────────────────────────────────────────────────────────

function SearchBar() {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isDark = theme.palette.mode === "dark";

  const idleBorderColor = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.09)";
  const borderColor = focused ? theme.palette.primary.main : idleBorderColor;

  const idleBgColor = isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)";
  const bgColor = focused ? alpha(theme.palette.primary.main, 0.06) : idleBgColor;

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Escape") inputRef.current?.blur();
  }, []);

  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        width: { xs: 160, sm: 240, md: 320 },
        borderRadius: "10px",
        border: "1px solid",
        borderColor,
        backgroundColor: bgColor,
        transition: "all 0.22s ease",
        boxShadow: focused
          ? `0 0 0 3px ${alpha(theme.palette.primary.main, 0.12)}`
          : "none",
        px: 1.5,
        gap: 1,
      }}
    >
      <SearchIcon
        sx={{
          fontSize: 18,
          color: focused ? "primary.main" : "text.secondary",
          transition: "color 0.2s ease",
          flexShrink: 0,
        }}
      />
      <InputBase
        inputRef={inputRef}
        placeholder="Search…"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={handleKeyDown}
        inputProps={{ "aria-label": "search" }}
        sx={{
          flex: 1,
          "& .MuiInputBase-input": {
            py: 0.85,
            fontSize: "0.875rem",
            color: "text.primary",
            "&::placeholder": { color: "text.secondary", opacity: 1 },
          },
        }}
      />

      {/* Keyboard shortcut hint */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          gap: 0.3,
          opacity: focused ? 0 : 0.45,
          transition: "opacity 0.2s ease",
          flexShrink: 0,
        }}
      >
        {["⌘", "K"].map((key) => (
          <Box
            key={key}
            sx={{
              px: 0.6,
              py: 0.1,
              borderRadius: "4px",
              border: "1px solid",
              borderColor: "divider",
              fontSize: "0.65rem",
              lineHeight: 1.6,
              color: "text.secondary",
              fontFamily: "monospace",
            }}
          >
            {key}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

// ─── Action Icon Button ───────────────────────────────────────────────────────

function ActionButton({ label, onClick, children, pulse = false }: Readonly<ActionButtonProps>) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Tooltip title={label} arrow>
      <IconButton
        onClick={onClick}
        aria-label={label}
        size="small"
        sx={{
          width: 36,
          height: 36,
          borderRadius: "9px",
          border: "1px solid",
          borderColor: isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)",
          color: "text.secondary",
          backgroundColor: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
          transition: "all 0.2s ease",
          position: "relative",
          "&:hover": {
            color: "primary.main",
            borderColor: alpha(theme.palette.primary.main, 0.35),
            backgroundColor: alpha(theme.palette.primary.main, 0.07),
            transform: "translateY(-1px)",
            boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.2)}`,
          },
          "&:active": { transform: "translateY(0px)" },
          ...(pulse && {
            "&::after": {
              content: '""',
              position: "absolute",
              inset: -2,
              borderRadius: "11px",
              border: `2px solid ${alpha(theme.palette.primary.main, 0.4)}`,
              animation: "pulseRing 2s ease-out infinite",
            },
            "@keyframes pulseRing": {
              "0%": { transform: "scale(1)", opacity: 0.7 },
              "70%": { transform: "scale(1.15)", opacity: 0 },
              "100%": { transform: "scale(1.15)", opacity: 0 },
            },
          }),
        }}
      >
        {children}
      </IconButton>
    </Tooltip>
  );
}

// ─── Cool Feature Button ──────────────────────────────────────────────────────

function CoolFeatureButton() {
  const theme = useTheme();
  const [hovered, setHovered] = useState(false);

  const borderColor = alpha(theme.palette.primary.main, hovered ? 0.6 : 0.25);
  const bgStart = alpha(theme.palette.primary.main, hovered ? 0.18 : 0.08);
  const bgEnd = alpha(theme.palette.secondary.main, hovered ? 0.12 : 0.05);

  return (
    <Tooltip title="AI Insights" arrow>
      <Box
        component="button"
        aria-label="AI Insights"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.75,
          px: 1.5,
          height: 36,
          borderRadius: "9px",
          border: "1px solid",
          borderColor,
          background: `linear-gradient(135deg, ${bgStart}, ${bgEnd})`,
          cursor: "pointer",
          transition: "all 0.25s ease",
          transform: hovered ? "translateY(-1px)" : "none",
          boxShadow: hovered
            ? `0 4px 16px ${alpha(theme.palette.primary.main, 0.28)}`
            : "none",
          outline: "none",
          "&:focus-visible": {
            outline: `2px solid ${theme.palette.primary.main}`,
            outlineOffset: 2,
          },
        }}
      >
        <AutoAwesomeIcon
          sx={{
            fontSize: 15,
            color: "primary.main",
            transition: "transform 0.3s ease",
            transform: hovered ? "rotate(20deg) scale(1.15)" : "none",
          }}
        />
        <Typography
          variant="caption"
          sx={{
            fontWeight: 600,
            fontSize: "0.775rem",
            background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            display: { xs: "none", lg: "block" },
            whiteSpace: "nowrap",
          }}
        >
          AI Insights
        </Typography>
      </Box>
    </Tooltip>
  );
}

// ─── User Menu ────────────────────────────────────────────────────────────────

const MENU_ITEMS = [
  { label: "Profile", icon: <PersonIcon fontSize="small" /> },
  { label: "Settings", icon: <SettingsIcon fontSize="small" /> },
] as const;

function UserMenu({ user }: Readonly<UserMenuProps>) {
  const theme = useTheme();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const open = Boolean(anchor);
  const isDark = theme.palette.mode === "dark";

  const handleOpen = useCallback((e: React.MouseEvent<HTMLElement>) => {
    setAnchor(e.currentTarget);
  }, []);

  const handleClose = useCallback(() => setAnchor(null), []);

  const idleTriggerBorder = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.09)";
  const triggerBorderColor = open ? alpha(theme.palette.primary.main, 0.35) : idleTriggerBorder;

  const triggerBg = open ? alpha(theme.palette.primary.main, 0.07) : "transparent";

  const menuBg = isDark ? "#0E1228" : "#fff";
  const menuShadow = isDark
    ? "0 8px 32px rgba(0,0,0,0.7)"
    : "0 8px 32px rgba(0,0,0,0.12)";

  return (
    <>
      <Box
        onClick={handleOpen}
        aria-controls={open ? "user-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleOpen(e as unknown as React.MouseEvent<HTMLElement>);
        }}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.75,
          pl: 0.5,
          pr: 1,
          py: 0.5,
          borderRadius: "10px",
          border: "1px solid",
          borderColor: triggerBorderColor,
          backgroundColor: triggerBg,
          cursor: "pointer",
          transition: "all 0.2s ease",
          "&:hover": {
            borderColor: alpha(theme.palette.primary.main, 0.3),
            backgroundColor: alpha(theme.palette.primary.main, 0.05),
          },
          "&:focus-visible": {
            outline: `2px solid ${theme.palette.primary.main}`,
            outlineOffset: 2,
          },
        }}
      >
        <Avatar
          sx={{
            width: 28,
            height: 28,
            fontSize: "0.75rem",
            fontWeight: 700,
            background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            boxShadow: `0 0 8px ${alpha(theme.palette.primary.main, 0.4)}`,
          }}
        >
          {user.name.charAt(0)}
        </Avatar>

        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <Typography
            variant="body2"
            sx={{ fontWeight: 600, fontSize: "0.8rem", lineHeight: 1.2, color: "text.primary" }}
          >
            {user.name}
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", fontSize: "0.68rem", lineHeight: 1 }}
          >
            Admin
          </Typography>
        </Box>

        <KeyboardArrowDownIcon
          sx={{
            fontSize: 16,
            color: "text.secondary",
            transition: "transform 0.2s ease",
            transform: open ? "rotate(180deg)" : "none",
            display: { xs: "none", md: "block" },
          }}
        />
      </Box>

      <Menu
        id="user-menu"
        anchorEl={anchor}
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              mt: 1,
              minWidth: 220,
              borderRadius: "12px",
              border: "1px solid",
              borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.09)",
              backgroundColor: menuBg,
              backgroundImage: "none",
              boxShadow: menuShadow,
              overflow: "hidden",
            },
          },
        }}
      >
        {/* User info header */}
        <Box sx={{ px: 2, py: 1.5, borderBottom: "1px solid", borderColor: "divider" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Avatar
              sx={{
                width: 38,
                height: 38,
                fontWeight: 700,
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              }}
            >
              {user.name.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
                {user.name}
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>
                {user.email}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Nav items */}
        <Box sx={{ py: 0.75 }}>
          {MENU_ITEMS.map(({ label, icon }) => (
            <MenuItem
              key={label}
              sx={{
                mx: 0.75,
                borderRadius: "8px",
                gap: 1.25,
                py: 1,
                fontSize: "0.875rem",
                color: "text.primary",
                "&:hover": {
                  backgroundColor: alpha(theme.palette.primary.main, 0.07),
                  color: "primary.main",
                  "& .MuiListItemIcon-root": { color: "primary.main" },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: "auto", color: "text.secondary" }}>
                {icon}
              </ListItemIcon>
              {label}
            </MenuItem>
          ))}
        </Box>

        <Divider sx={{ borderColor: "divider" }} />

        {/* Logout */}
        <Box sx={{ py: 0.75 }}>
          <MenuItem
            sx={{
              mx: 0.75,
              borderRadius: "8px",
              gap: 1.25,
              py: 1,
              fontSize: "0.875rem",
              color: "error.main",
              "&:hover": {
                backgroundColor: alpha(theme.palette.error.main, 0.08),
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: "auto", color: "error.main" }}>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            Logout
          </MenuItem>
        </Box>
      </Menu>
    </>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────

export default function Header() {
  const theme = useTheme();
  const { mode, toggleColorMode } = useColorMode();
  const [scrolled, setScrolled] = useState(false);
  const isDark = mode === "dark";
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // AppBar background — extracted to avoid nested ternaries
  const scrolledBg = isDark ? alpha("#080B18", 0.88) : alpha("#ffffff", 0.9);
  const idleBg = isDark ? alpha("#080B18", 0.6) : alpha("#ffffff", 0.7);
  const appBarBg = scrolled ? scrolledBg : idleBg;

  const scrolledBorderColor = isDark ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.09)";
  const appBarBorderColor = scrolled ? scrolledBorderColor : "transparent";

  const scrolledShadow = isDark ? "0 4px 24px rgba(0,0,0,0.5)" : "0 4px 24px rgba(0,0,0,0.08)";
  const appBarShadow = scrolled ? scrolledShadow : "none";

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        top: 0,
        zIndex: theme.zIndex.appBar,
        height: HEADER_HEIGHT,
        backgroundImage: "none",
        backgroundColor: appBarBg,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid",
        borderColor: appBarBorderColor,
        boxShadow: appBarShadow,
        transition: "all 0.3s ease",
      }}
    >
      <Toolbar
        sx={{
          height: HEADER_HEIGHT,
          minHeight: `${HEADER_HEIGHT}px !important`,
          px: { xs: 2, sm: 3 },
          gap: 2,
        }}
      >
        {/* ── Left: Logo ─────────────────────────────────────────────────── */}
        {/* TODO add Button for toggle in phone */}

        {/* ── Center: Search ─────────────────────────────────────────────── */}
        <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <SearchBar />
        </Box>

        {/* ── Right: Actions ─────────────────────────────────────────────── */}
        <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.75, sm: 1 } }}>
          {/* Notifications */}
          <ActionButton label="Notifications" pulse={MOCK_USER.notificationCount > 0}>
            <Badge
              badgeContent={MOCK_USER.notificationCount}
              color="error"
              max={9}
              sx={{
                "& .MuiBadge-badge": {
                  fontSize: "0.6rem",
                  height: 16,
                  minWidth: 16,
                  top: -2,
                  right: -2,
                  boxShadow: `0 0 0 2px ${isDark ? "#080B18" : "#fff"}`,
                },
              }}
            >
              <NotificationsIcon sx={{ fontSize: 18 }} />
            </Badge>
          </ActionButton>

          {/* Theme toggle */}
          <ActionButton
            label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            onClick={toggleColorMode}
          >
            {isDark ? (
              <LightModeIcon sx={{ fontSize: 17 }} />
            ) : (
              <DarkModeIcon sx={{ fontSize: 17 }} />
            )}
          </ActionButton>

          {/* AI Insights */}
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <CoolFeatureButton />
          </Box>

          {/* Divider */}
          <Box
            sx={{
              width: "1px",
              height: 22,
              backgroundColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)",
              mx: 0.25,
              display: { xs: "none", sm: "block" },
            }}
          />

          {/* User avatar + menu */}
          <UserMenu user={MOCK_USER} />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
