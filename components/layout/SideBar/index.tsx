"use client";

import { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Tooltip,
  Popover,
  Typography,
  IconButton,
  alpha,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { SIDEBAR_CONFIG } from "./constants/sidebar.config";
import type { SidebarItem, SidebarSection } from "./constants/sidebar.config";
import { useSidebar } from "./hooks/useSidebar";
import Logo from "@/components/ui/Logo";

// ─── Constants ────────────────────────────────────────────────────────────────

const EXPANDED_WIDTH = 248;
const COLLAPSED_WIDTH = 68;


// ─── Collapse Toggle ──────────────────────────────────────────────────────────

function CollapseToggle({ collapsed, onToggle }: Readonly<{ collapsed: boolean; onToggle: () => void }>) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        px: 1,
        py: 1.25,
        borderTop: "1px solid",
        borderColor: "divider",
        display: "flex",
        justifyContent: collapsed ? "center" : "flex-end",
        transition: "justify-content 0.25s ease",
      }}
    >
      <Tooltip title={collapsed ? "Expand sidebar" : "Collapse sidebar"} placement="right" arrow>
        <IconButton
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          size="small"
          sx={{
            width: 34,
            height: 34,
            borderRadius: "8px",
            border: "1px solid",
            borderColor: alpha(theme.palette.primary.main, 0.2),
            color: "text.secondary",
            backgroundColor: alpha(theme.palette.primary.main, 0.04),
            transition: "all 0.2s ease",
            "&:hover": {
              color: "primary.main",
              borderColor: alpha(theme.palette.primary.main, 0.4),
              backgroundColor: alpha(theme.palette.primary.main, 0.1),
              transform: "scale(1.05)",
            },
          }}
        >
          {collapsed ? <MenuIcon sx={{ fontSize: 17 }} /> : <MenuOpenIcon sx={{ fontSize: 17 }} />}
        </IconButton>
      </Tooltip>
    </Box>
  );
}

// ─── Section Label ────────────────────────────────────────────────────────────

function SectionLabel({ title, collapsed }: Readonly<{ title?: string; collapsed: boolean }>) {
  if (!title) return null;

  return (
    <Box
      sx={{
        px: 2.5,
        pt: 2,
        pb: 0.5,
        overflow: "hidden",
        height: collapsed ? 0 : "auto",
        opacity: collapsed ? 0 : 1,
        transition: "opacity 0.2s ease, height 0.25s ease",
        pointerEvents: "none",
      }}
    >
      <Typography
        variant="overline"
        sx={{
          fontSize: "0.62rem",
          fontWeight: 700,
          letterSpacing: "0.1em",
          color: "text.secondary",
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}

// ─── Item Badge ───────────────────────────────────────────────────────────────

function ItemBadge({ badge }: Readonly<{ badge: number | string }>) {
  const theme = useTheme();
  const isNumber = typeof badge === "number";

  return (
    <Box
      sx={{
        px: 0.75,
        py: 0.1,
        borderRadius: "6px",
        backgroundColor: isNumber
          ? alpha(theme.palette.error.main, 0.15)
          : alpha(theme.palette.secondary.main, 0.15),
        color: isNumber ? "error.main" : "secondary.main",
        fontSize: "0.62rem",
        fontWeight: 700,
        lineHeight: 1.6,
        letterSpacing: "0.02em",
        flexShrink: 0,
        minWidth: 18,
        textAlign: "center",
      }}
    >
      {isNumber && badge > 99 ? "99+" : badge}
    </Box>
  );
}

// ─── Nav Item (leaf) ─────────────────────────────────────────────────────────

interface NavItemProps {
  item: SidebarItem;
  collapsed: boolean;
  depth?: number;
  active: boolean;
  onActivate: (id: string) => void;
}

function NavItem({ item, collapsed, depth = 0, active, onActivate }: Readonly<NavItemProps>) {
  const theme = useTheme();
  const isChild = depth > 0;

  const button = (
    <ListItemButton
      onClick={() => onActivate(item.id)}
      selected={active}
      aria-label={item.label}
      aria-current={active ? "page" : undefined}
      sx={{
        mx: 1,
        mb: 0.25,
        borderRadius: "9px",
        pl: isChild ? (collapsed ? 1.5 : 2.5) : 1.5,
        pr: 1.25,
        py: isChild ? 0.65 : 0.85,
        minHeight: isChild ? 34 : 40,
        gap: 1.25,
        justifyContent: collapsed ? "center" : "flex-start",
        transition: "all 0.18s ease",
        color: active ? "primary.main" : "text.secondary",
        backgroundColor: active
          ? alpha(theme.palette.primary.main, 0.12)
          : "transparent",
        "&:hover": {
          backgroundColor: active
            ? alpha(theme.palette.primary.main, 0.16)
            : alpha(theme.palette.primary.main, 0.07),

          "& .nav-icon": { transform: "scale(1.1)" },
        },
        "&.Mui-selected": {
          backgroundColor: alpha(theme.palette.primary.main, 0.12),
          "&:hover": { backgroundColor: alpha(theme.palette.primary.main, 0.16) },
        },
        // Active left accent bar
        "&::before": active
          ? {
              content: '""',
              position: "absolute",
              left: -1,
              top: "20%",
              bottom: "20%",
              width: 3,
              borderRadius: "0 3px 3px 0",
              backgroundColor: theme.palette.primary.main,
              boxShadow: `0 0 8px ${alpha(theme.palette.primary.main, 0.5)}`,
            }
          : {},
        position: "relative",
        overflow: "visible",
      }}
    >
      {/* Icon */}
      <ListItemIcon
        className="nav-icon"
        sx={{
          minWidth: "auto",
          color: "inherit",
          fontSize: isChild ? 17 : 20,
          transition: "transform 0.2s ease, color 0.2s ease",
          "& svg": { fontSize: "inherit" },
          ...(active && {
            filter: `drop-shadow(0 0 4px ${alpha(theme.palette.primary.main, 0.5)})`,
          }),
        }}
      >
        {item.icon}
      </ListItemIcon>

      {/* Label + badge */}
      {!collapsed && (
        <>
          <ListItemText
            primary={item.label}
            slotProps={{
              primary: {
                noWrap: true,
                sx: {
                  fontSize: isChild ? "0.8rem" : "0.875rem",
                  fontWeight: active ? 600 : 500,
                  lineHeight: 1.2,
                },
              },
            }}
            sx={{ my: 0, flex: 1 }}
          />
          {item.badge !== undefined && <ItemBadge badge={item.badge} />}
        </>
      )}
    </ListItemButton>
  );

  if (collapsed) {
    return (
      <ListItem disablePadding sx={{ display: "block" }}>
        <Tooltip title={item.label} placement="right" arrow>
          {button}
        </Tooltip>
      </ListItem>
    );
  }

  return <ListItem disablePadding sx={{ display: "block" }}>{button}</ListItem>;
}

// ─── Collapsed Group Popover ──────────────────────────────────────────────────

interface CollapsedGroupPopoverProps {
  item: SidebarItem;
  activeId: string;
  onActivate: (id: string) => void;
}

function CollapsedGroupPopover({
  item,
  activeId,
  onActivate,
}: Readonly<CollapsedGroupPopoverProps>) {
  const theme = useTheme();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const open = Boolean(anchor);
  const hasActiveChild = item.children?.some((c) => c.id === activeId) ?? false;
  const isDark = theme.palette.mode === "dark";

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => setAnchor(e.currentTarget);
  const handleClose = () => setAnchor(null);

  const handleChildClick = (id: string) => {
    onActivate(id);
    handleClose();
  };

  return (
    <ListItem disablePadding sx={{ display: "block" }}>
      {/* Trigger icon button */}
      <Tooltip title={open ? "" : item.label} placement="right" arrow>
        <ListItemButton
          onClick={handleOpen}
          aria-haspopup="true"
          aria-expanded={open}
          aria-label={item.label}
          sx={{
            mx: 1,
            mb: 0.25,
            borderRadius: "9px",
            pl: 1.5,
            pr: 1.5,
            py: 0.85,
            minHeight: 40,
            justifyContent: "center",
            transition: "all 0.18s ease",
            color: hasActiveChild || open ? "primary.main" : "text.secondary",
            backgroundColor: open
              ? alpha(theme.palette.primary.main, 0.14)
              : hasActiveChild
              ? alpha(theme.palette.primary.main, 0.08)
              : "transparent",
            "&:hover": {
              backgroundColor: alpha(theme.palette.primary.main, 0.09),
              "& .nav-icon": { transform: "scale(1.1)" },
            },
          }}
        >
          <ListItemIcon
            className="nav-icon"
            sx={{
              minWidth: "auto",
              color: "inherit",
              fontSize: 20,
              transition: "transform 0.2s ease",
              "& svg": { fontSize: "inherit" },
              ...((hasActiveChild || open) && {
                filter: `drop-shadow(0 0 4px ${alpha(theme.palette.primary.main, 0.45)})`,
              }),
            }}
          >
            {item.icon}
          </ListItemIcon>
        </ListItemButton>
      </Tooltip>

      {/* Flyout popover */}
      <Popover
        open={open}
        anchorEl={anchor}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        disableAutoFocus
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              ml: 1,
              minWidth: 200,
              borderRadius: "12px",
              border: "1px solid",
              borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.09)",
              backgroundColor: isDark ? "#0E1228" : "#fff",
              backgroundImage: "none",
              boxShadow: isDark
                ? "0 8px 32px rgba(0,0,0,0.65)"
                : "0 8px 32px rgba(0,0,0,0.12)",
              overflow: "hidden",
            },
          },
        }}
      >
        {/* Group header */}
        <Box
          sx={{
            px: 2,
            py: 1.25,
            borderBottom: "1px solid",
            borderColor: "divider",
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Box
            sx={{
              color: "primary.main",
              fontSize: 16,
              display: "flex",
              "& svg": { fontSize: "inherit" },
            }}
          >
            {item.icon}
          </Box>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              fontSize: "0.75rem",
              color: "text.primary",
              letterSpacing: "0.02em",
            }}
          >
            {item.label}
          </Typography>
        </Box>

        {/* Child links */}
        <List disablePadding sx={{ py: 0.75 }}>
          {item.children?.map((child) => {
            const isChildActive = child.id === activeId;
            return (
              <ListItem key={child.id} disablePadding>
                <ListItemButton
                  onClick={() => handleChildClick(child.id)}
                  selected={isChildActive}
                  aria-current={isChildActive ? "page" : undefined}
                  sx={{
                    mx: 0.75,
                    borderRadius: "8px",
                    py: 0.75,
                    px: 1.25,
                    gap: 1.25,
                    color: isChildActive ? "primary.main" : "text.secondary",
                    backgroundColor: isChildActive
                      ? alpha(theme.palette.primary.main, 0.1)
                      : "transparent",
                    "&:hover": {
                      backgroundColor: alpha(theme.palette.primary.main, 0.07),
                      color: isChildActive ? "primary.main" : "text.primary",
                    },
                    "&.Mui-selected": {
                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                      "&:hover": { backgroundColor: alpha(theme.palette.primary.main, 0.14) },
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: "auto",
                      color: "inherit",
                      fontSize: 16,
                      "& svg": { fontSize: "inherit" },
                    }}
                  >
                    {child.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={child.label}
                    slotProps={{
                      primary: {
                        sx: {
                          fontSize: "0.825rem",
                          fontWeight: isChildActive ? 600 : 500,
                          lineHeight: 1.3,
                        },
                      },
                    }}
                    sx={{ my: 0 }}
                  />
                  {child.badge !== undefined && <ItemBadge badge={child.badge} />}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Popover>
    </ListItem>
  );
}

// ─── Nav Group (parent with children) ────────────────────────────────────────

interface NavGroupProps {
  item: SidebarItem;
  collapsed: boolean;
  expanded: boolean;
  activeId: string;
  onToggle: (id: string) => void;
  onActivate: (id: string) => void;
}

function NavGroup({
  item,
  collapsed,
  expanded,
  activeId,
  onToggle,
  onActivate,
}: Readonly<NavGroupProps>) {
  const theme = useTheme();
  const hasActiveChild = item.children?.some((c) => c.id === activeId) ?? false;
  const isActive = hasActiveChild;

  // When collapsed → delegate to popover variant
  if (collapsed) {
    return (
      <CollapsedGroupPopover
        item={item}
        activeId={activeId}
        onActivate={onActivate}
      />
    );
  }

  return (
    <ListItem disablePadding sx={{ display: "block" }}>
      <ListItemButton
        onClick={() => onToggle(item.id)}
        aria-label={item.label}
        aria-expanded={expanded}
        sx={{
          mx: 1,
          mb: 0.25,
          borderRadius: "9px",
          pl: 1.5,
          pr: 1.25,
          py: 0.85,
          minHeight: 40,
          gap: 1.25,
          transition: "all 0.18s ease",
          color: isActive ? "primary.main" : "text.secondary",
          backgroundColor: isActive
            ? alpha(theme.palette.primary.main, 0.08)
            : "transparent",
          "&:hover": {
            backgroundColor: alpha(theme.palette.primary.main, 0.07),
            "& .nav-icon": { transform: "scale(1.1)" },
          },
        }}
      >
        <ListItemIcon
          className="nav-icon"
          sx={{
            minWidth: "auto",
            color: "inherit",
            fontSize: 20,
            transition: "transform 0.2s ease",
            "& svg": { fontSize: "inherit" },
            ...(isActive && {
              filter: `drop-shadow(0 0 4px ${alpha(theme.palette.primary.main, 0.45)})`,
            }),
          }}
        >
          {item.icon}
        </ListItemIcon>

        <ListItemText
          primary={item.label}
          slotProps={{
            primary: {
              noWrap: true,
              sx: {
                fontSize: "0.875rem",
                fontWeight: isActive ? 600 : 500,
                lineHeight: 1.2,
              },
            },
          }}
          sx={{ my: 0, flex: 1 }}
        />
        {item.badge !== undefined && <ItemBadge badge={item.badge} />}
        <Box
          sx={{
            color: "text.secondary",
            display: "flex",
            transition: "transform 0.25s ease",
            transform: expanded ? "rotate(0deg)" : "rotate(-90deg)",
            ml: 0.5,
          }}
        >
          <ExpandMoreIcon sx={{ fontSize: 17 }} />
        </Box>
      </ListItemButton>

      <Collapse in={expanded} timeout={220} unmountOnExit>
        <List disablePadding sx={{ mt: 0.25 }}>
          {item.children?.map((child) => (
            <NavItem
              key={child.id}
              item={child}
              collapsed={false}
              depth={1}
              active={child.id === activeId}
              onActivate={onActivate}
            />
          ))}
        </List>
      </Collapse>
    </ListItem>
  );
}

// ─── Nav Section ─────────────────────────────────────────────────────────────

interface NavSectionProps {
  section: SidebarSection;
  collapsed: boolean;
  expandedIds: Set<string>;
  activeId: string;
  onToggle: (id: string) => void;
  onActivate: (id: string) => void;
}

function NavSection({
  section,
  collapsed,
  expandedIds,
  activeId,
  onToggle,
  onActivate,
}: Readonly<NavSectionProps>) {
  return (
    <Box component="nav" aria-label={section.title ?? section.id}>
      <SectionLabel title={section.title} collapsed={collapsed} />
      <List disablePadding sx={{ px: 0 }}>
        {section.items.map((item) => {
          const hasChildren = (item.children?.length ?? 0) > 0;

          if (hasChildren) {
            return (
              <NavGroup
                key={item.id}
                item={item}
                collapsed={collapsed}
                expanded={expandedIds.has(item.id)}
                activeId={activeId}
                onToggle={onToggle}
                onActivate={onActivate}
              />
            );
          }

          return (
            <NavItem
              key={item.id}
              item={item}
              collapsed={collapsed}
              active={item.id === activeId}
              onActivate={onActivate}
            />
          );
        })}
      </List>
    </Box>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────

export default function Sidebar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { collapsed, expandedIds, activeId, toggleCollapsed, toggleExpanded, setActiveId } =
    useSidebar();

  const drawerWidth = collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH;

  const paperSx = {
    width: drawerWidth,
    flexShrink: 0,
    borderRight: "1px solid",
    borderColor: "divider",
    background: theme.palette.sidebar,
    backgroundImage: "none",
    transition: `width 0.25s cubic-bezier(0.4,0,0.2,1)`,
    overflowX: "hidden",
    display: "flex",
    flexDirection: "column" as const,
    boxShadow:
      theme.palette.mode === "dark"
        ? "2px 0 20px rgba(0,0,0,0.4)"
        : "2px 0 12px rgba(0,0,0,0.06)",
  };

  const drawerContent = (
    <>
      {/* Logo */}
      <Logo collapsed={collapsed} />

      {/* Scrollable nav */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          py: 1,
          "&::-webkit-scrollbar": { width: 4 },
          "&::-webkit-scrollbar-track": { background: "transparent" },
          "&::-webkit-scrollbar-thumb": {
            borderRadius: 4,
            background: alpha(theme.palette.primary.main, 0.2),
          },
          "&::-webkit-scrollbar-thumb:hover": {
            background: alpha(theme.palette.primary.main, 0.4),
          },
        }}
      >
        {SIDEBAR_CONFIG.map((section, idx) => (
          <Box
            key={section.id}
            sx={{
              borderBottom:
                idx < SIDEBAR_CONFIG.length - 1 && !collapsed
                  ? "1px solid"
                  : "none",
              borderColor: "divider",
              pb: idx < SIDEBAR_CONFIG.length - 1 ? 0.5 : 0,
              mb: idx < SIDEBAR_CONFIG.length - 1 ? 0.5 : 0,
            }}
          >
            <NavSection
              section={section}
              collapsed={collapsed}
              expandedIds={expandedIds}
              activeId={activeId}
              onToggle={toggleExpanded}
              onActivate={setActiveId}
            />
          </Box>
        ))}
      </Box>

      {/* Bottom: Version tag */}
      {!collapsed && (
        <Box
          sx={{
            px: 2.5,
            py: 1.25,
            borderTop: "1px solid",
            borderColor: "divider",
            display: "flex",
            alignItems: "center",
            gap: 1,
            opacity: 0.6,
          }}
        >
          <ChevronRightIcon sx={{ fontSize: 12, color: "text.secondary" }} />
          <Typography variant="caption" sx={{ fontSize: "0.65rem", color: "text.secondary", letterSpacing: "0.05em" }}>
            NexAdmin v1.0.0
          </Typography>
        </Box>
      )}

      {/* Collapse toggle */}
      <CollapseToggle collapsed={collapsed} onToggle={toggleCollapsed} />
    </>
  );

  // Mobile: temporary Drawer (overlay)
  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={!collapsed}
        onClose={toggleCollapsed}
        ModalProps={{ keepMounted: true }}
        sx={{ "& .MuiDrawer-paper": { ...paperSx, width: EXPANDED_WIDTH } }}
      >
        {drawerContent}
      </Drawer>
    );
  }

  // Desktop: permanent Drawer (pushes content)
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        transition: `width 0.25s cubic-bezier(0.4,0,0.2,1)`,
        "& .MuiDrawer-paper": paperSx,
      }}
    >
      {drawerContent}
    </Drawer>
  );
}
